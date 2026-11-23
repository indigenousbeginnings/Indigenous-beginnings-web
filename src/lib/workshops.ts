import { connection } from "next/server";
import { getDemoWorkshops, withDemoSpots } from "./demo-data";
import { tryCreateClient, createServiceClient } from "./supabase/server";
import { isSupabaseConfigured, isUnlimitedSpots } from "./utils";
import type { Rsvp, Workshop, WorkshopWithSpots } from "./types";
import type { WorkshopCategory } from "./constants";

function normalizeWorkshop(row: Record<string, unknown>): Workshop {
  const eventDate =
    (row.event_date as string | undefined) ||
    (row.starts_at as string | undefined) ||
    "";
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    category: row.category as Workshop["category"],
    location: String(row.location ?? ""),
    event_date: eventDate,
    ends_at: (row.ends_at as string | null) ?? null,
    status_badge: (row.status_badge as string | null) ?? null,
    max_spots: (row.max_spots as number | null) ?? null,
    is_published: Boolean(row.is_published),
    created_at: row.created_at as string | undefined,
    updated_at: row.updated_at as string | undefined,
  };
}

function computeSpots(
  workshop: Workshop,
  rsvps: Pick<Rsvp, "workshop_id" | "guests_count" | "status">[],
): WorkshopWithSpots {
  const confirmed = rsvps
    .filter((r) => r.workshop_id === workshop.id && r.status === "confirmed")
    .reduce((sum, r) => sum + r.guests_count, 0);
  return {
    ...workshop,
    confirmed_guests: confirmed,
    spots_remaining: isUnlimitedSpots(workshop.max_spots)
      ? Number.MAX_SAFE_INTEGER
      : Math.max(0, (workshop.max_spots ?? 0) - confirmed),
  };
}

export async function getUpcomingWorkshops(limit?: number): Promise<WorkshopWithSpots[]> {
  await connection();

  if (!isSupabaseConfigured()) {
    const demos = withDemoSpots(getDemoWorkshops()).sort(
      (a, b) => +new Date(a.event_date) - +new Date(b.event_date),
    );
    return typeof limit === "number" ? demos.slice(0, limit) : demos;
  }

  const supabase = await tryCreateClient();
  if (!supabase) return withDemoSpots(getDemoWorkshops());

  const now = new Date().toISOString();
  const { data: workshops, error } = await supabase
    .from("workshops")
    .select("*")
    .eq("is_published", true)
    .gte("event_date", now)
    .order("event_date", { ascending: true });

  if (error || !workshops) {
    console.error(error);
    return withDemoSpots(getDemoWorkshops());
  }

  // Graceful fallback before SQL seeding so the UI never shows an empty calendar
  if (workshops.length === 0) {
    return withDemoSpots(getDemoWorkshops()).slice(
      0,
      typeof limit === "number" ? limit : undefined,
    );
  }

  const ids = workshops.map((w) => w.id);
  const { data: rsvps } = await supabase
    .from("workshop_rsvps")
    .select("workshop_id, guests_count, status")
    .in("workshop_id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"])
    .eq("status", "confirmed");

  const withSpots = (workshops as Record<string, unknown>[]).map((row) =>
    computeSpots(normalizeWorkshop(row), (rsvps as Rsvp[]) || []),
  );
  return typeof limit === "number" ? withSpots.slice(0, limit) : withSpots;
}

export async function getWorkshopsByCategory(
  category: WorkshopCategory | "All",
): Promise<WorkshopWithSpots[]> {
  const all = await getUpcomingWorkshops();
  if (category === "All") return all;
  return all.filter((w) => w.category === category);
}

export async function getWorkshopById(id: string): Promise<WorkshopWithSpots | null> {
  const all = await getUpcomingWorkshops();
  const found = all.find((w) => w.id === id);
  if (found) return found;

  // Also allow looking up past/unpublished workshops by id for RSVP edge cases
  if (!isSupabaseConfigured() || id.startsWith("demo-")) {
    return withDemoSpots(getDemoWorkshops()).find((w) => w.id === id) ?? null;
  }

  const supabase = await tryCreateClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("workshops")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return null;
  return computeSpots(normalizeWorkshop(data as Record<string, unknown>), []);
}

export async function getAllWorkshopsAdmin(): Promise<WorkshopWithSpots[]> {
  await connection();
  if (!isSupabaseConfigured()) {
    return withDemoSpots(getDemoWorkshops());
  }

  const supabase = createServiceClient();
  const { data: workshops, error } = await supabase
    .from("workshops")
    .select("*")
    .order("event_date", { ascending: true });

  if (error || !workshops) {
    console.error(error);
    return withDemoSpots(getDemoWorkshops());
  }

  const ids = workshops.map((w) => w.id);
  const { data: rsvps } = await supabase
    .from("workshop_rsvps")
    .select("workshop_id, guests_count, status")
    .in("workshop_id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"]);

  return (workshops as Record<string, unknown>[]).map((row) =>
    computeSpots(
      normalizeWorkshop(row),
      ((rsvps as Rsvp[]) || []).filter((r) => r.status === "confirmed"),
    ),
  );
}

export async function getRsvpsForWorkshop(workshopId: string): Promise<Rsvp[]> {
  await connection();
  if (!isSupabaseConfigured() || workshopId.startsWith("demo-")) {
    return [];
  }
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("workshop_rsvps")
    .select("*")
    .eq("workshop_id", workshopId)
    .order("created_at", { ascending: true });
  if (error) {
    console.error(error);
    return [];
  }
  return (data as Rsvp[]) || [];
}
