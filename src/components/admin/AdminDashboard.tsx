"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminLogout } from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";
import { EventsTab } from "./EventsTab";
import { PhotosTab } from "./PhotosTab";
import { ListservTab } from "./ListservTab";
import type { Rsvp, Subscriber, WorkshopWithSpots } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tab = "events" | "photos" | "listserv";

type Props = {
  workshops: WorkshopWithSpots[];
  rsvpsByWorkshop: Record<string, Rsvp[]>;
  subscribers: Subscriber[];
  demoMode?: boolean;
};

export function AdminDashboard({
  workshops,
  rsvpsByWorkshop,
  subscribers,
  demoMode,
}: Props) {
  const [tab, setTab] = useState<Tab>("events");
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const tabs: { id: Tab; label: string }[] = [
    { id: "events", label: "Events" },
    { id: "photos", label: "Photos" },
    { id: "listserv", label: "Listserv" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl text-cedar sm:text-4xl">Admin</h1>
          {demoMode ? (
            <p className="mt-1 text-sm text-muted">
              Demo mode — connect Supabase Auth &amp; tables for live data.
            </p>
          ) : null}
        </div>
        <Button
          type="button"
          variant="ghost"
          disabled={pending}
          onClick={() => {
            startTransition(async () => {
              await adminLogout();
              router.push("/admin/login");
              router.refresh();
            });
          }}
        >
          Sign out
        </Button>
      </div>

      <div
        role="tablist"
        aria-label="Admin sections"
        className="flex gap-2 overflow-x-auto border-b border-line pb-2"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={cn(
              "tap-target shrink-0 rounded-md px-4 text-base font-semibold",
              tab === t.id
                ? "bg-cedar text-parchment"
                : "bg-sand text-charcoal hover:bg-line/60",
            )}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {tab === "events" ? (
          <EventsTab workshops={workshops} rsvpsByWorkshop={rsvpsByWorkshop} />
        ) : null}
        {tab === "photos" ? <PhotosTab /> : null}
        {tab === "listserv" ? <ListservTab subscribers={subscribers} /> : null}
      </div>
    </div>
  );
}
