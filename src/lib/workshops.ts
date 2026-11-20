import { connection } from "next/server";
import { getDemoWorkshops, withDemoSpots } from "./demo-data";
import { tryCreateClient, createServiceClient } from "./supabase/server";
import { isSupabaseConfigured, isUnlimitedSpots } from "./utils";
import type { Rsvp, Workshop, WorkshopWithSpots } from "./types";
import type { WorkshopCategory } from "./constants";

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
      (a, b) => +new Date(a.starts_at) - +new Date(b.starts_at),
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
    .gte("starts_at", now)
    .order("starts_at", { ascending: true });

  if (error || !workshops) {
    console.error(error);
    return withDemoSpots(getDemoWorkshops());
  }

  const ids = workshops.map((w) => w.id);
  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("workshop_id, guests_count, status")
    .in("workshop_id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"])
    .eq("status", "confirmed");

  const withSpots = (workshops as Workshop[]).map((w) =>
    computeSpots(w, (rsvps as Rsvp[]) || []),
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
  return all.find((w) => w.id === id) ?? null;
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
    .order("starts_at", { ascending: true });

  if (error || !workshops) {
    console.error(error);
    return withDemoSpots(getDemoWorkshops());
  }

  const ids = workshops.map((w) => w.id);
  const { data: rsvps } = await supabase
    .from("rsvps")
    .select("workshop_id, guests_count, status")
    .in("workshop_id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"]);

  return (workshops as Workshop[]).map((w) =>
    computeSpots(w, ((rsvps as Rsvp[]) || []).filter((r) => r.status === "confirmed")),
  );
}

export async function getRsvpsForWorkshop(workshopId: string): Promise<Rsvp[]> {
  await connection();
  if (!isSupabaseConfigured() || workshopId.startsWith("demo-")) {
    return [];
  }
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("rsvps")
    .select("*")
    .eq("workshop_id", workshopId)
    .order("created_at", { ascending: true });
  if (error) {
    console.error(error);
    return [];
  }
  return (data as Rsvp[]) || [];
}
