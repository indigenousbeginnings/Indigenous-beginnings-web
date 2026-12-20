import { connection } from "next/server";
import { formatInTimeZone, fromZonedTime } from "date-fns-tz";
import { getDemoWorkshops, withDemoSpots } from "./demo-data";
import { tryCreateClient, createServiceClient } from "./supabase/server";
import { isSupabaseConfigured, isUnlimitedSpots } from "./utils";
import type { Rsvp, Workshop, WorkshopWithSpots } from "./types";
import type { WorkshopCategory } from "./constants";

const PACIFIC = "America/Los_Angeles";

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

/** Start of the current calendar day in Pacific Time, as an ISO timestamp. */
export function startOfTodayPacificIso(now = new Date()): string {
  const day = formatInTimeZone(now, PACIFIC, "yyyy-MM-dd");
  return fromZonedTime(`${day}T00:00:00`, PACIFIC).toISOString();
}

function isUpcoming(eventDate: string, startIso: string) {
  return +new Date(eventDate) >= +new Date(startIso);
}

async function attachSpots(workshops: Workshop[]): Promise<WorkshopWithSpots[]> {
  if (workshops.length === 0) return [];

  const ids = workshops.map((w) => w.id).filter((id) => !id.startsWith("demo-"));
  if (!isSupabaseConfigured() || ids.length === 0) {
    return withDemoSpots(workshops);
  }

  const supabase = await tryCreateClient();
  if (!supabase) return withDemoSpots(workshops);

  const { data: rsvps } = await supabase
    .from("workshop_rsvps")
    .select("workshop_id, guests_count, status")
    .in("workshop_id", ids)
    .eq("status", "confirmed");

  return workshops.map((workshop) =>
    computeSpots(workshop, (rsvps as Rsvp[]) || []),
  );
}

async function loadPublishedWorkshops(): Promise<Workshop[] | null> {
  if (!isSupabaseConfigured()) {
    return getDemoWorkshops();
  }

  const supabase = await tryCreateClient();
  if (!supabase) return getDemoWorkshops();

  const { data: workshops, error } = await supabase
    .from("workshops")
    .select("*")
    .eq("is_published", true)
    .order("event_date", { ascending: true });

  if (error || !workshops) {
    console.error(error);
    return null;
  }

  return (workshops as Record<string, unknown>[]).map(normalizeWorkshop);
}

export async function getUpcomingWorkshops(limit?: number): Promise<WorkshopWithSpots[]> {
  await connection();
  const startIso = startOfTodayPacificIso();
  const published = await loadPublishedWorkshops();
  if (!published) return [];

  const upcoming = published
    .filter((workshop) => isUpcoming(workshop.event_date, startIso))
    .sort((a, b) => +new Date(a.event_date) - +new Date(b.event_date));

  const withSpots = await attachSpots(upcoming);
  return typeof limit === "number" ? withSpots.slice(0, limit) : withSpots;
}

export async function getPastWorkshops(): Promise<WorkshopWithSpots[]> {
  await connection();
  const startIso = startOfTodayPacificIso();
  const published = await loadPublishedWorkshops();
  if (!published) return [];

  const past = published
    .filter((workshop) => !isUpcoming(workshop.event_date, startIso))
    .sort((a, b) => +new Date(b.event_date) - +new Date(a.event_date));

  return attachSpots(past);
}

export async function getWorkshopsByCategory(
  category: WorkshopCategory | "All",
): Promise<WorkshopWithSpots[]> {
  const all = await getUpcomingWorkshops();
  if (category === "All") return all;
  return all.filter((w) => w.category === category);
}

export async function getWorkshopById(id: string): Promise<WorkshopWithSpots | null> {
  const upcoming = await getUpcomingWorkshops();
  const foundUpcoming = upcoming.find((w) => w.id === id);
  if (foundUpcoming) return foundUpcoming;

  const past = await getPastWorkshops();
  const foundPast = past.find((w) => w.id === id);
  if (foundPast) return foundPast;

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
