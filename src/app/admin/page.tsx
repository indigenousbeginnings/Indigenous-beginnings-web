import type { Metadata } from "next";
import { connection } from "next/server";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getDemoSubscribers } from "@/lib/demo-data";
import {
  getAllWorkshopsAdmin,
  getRsvpsForWorkshop,
} from "@/lib/workshops";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";
import type { Rsvp, Subscriber } from "@/lib/types";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const instant = false;

async function getSubscribers(): Promise<Subscriber[]> {
  await connection();
  if (!isSupabaseConfigured()) return getDemoSubscribers();
  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("listserv_subscribers")
      .select("*")
      .order("created_at", { ascending: false });
    if (error || !data) return getDemoSubscribers();
    return data as Subscriber[];
  } catch {
    return getDemoSubscribers();
  }
}

export default async function AdminPage() {
  const workshops = await getAllWorkshopsAdmin();
  const rsvpsByWorkshop: Record<string, Rsvp[]> = {};
  await Promise.all(
    workshops.map(async (w) => {
      rsvpsByWorkshop[w.id] = await getRsvpsForWorkshop(w.id);
    }),
  );
  const subscribers = await getSubscribers();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <AdminDashboard
        workshops={workshops}
        rsvpsByWorkshop={rsvpsByWorkshop}
        subscribers={subscribers}
        demoMode={!isSupabaseConfigured()}
      />
    </div>
  );
}
