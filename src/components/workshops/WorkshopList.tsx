"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { WORKSHOP_CATEGORIES, type WorkshopCategory } from "@/lib/constants";
import type { WorkshopWithSpots } from "@/lib/types";
import { cn, formatWorkshopRange, openGatheringBadge } from "@/lib/utils";
import { buildGoogleCalendarUrl, downloadIcsFile } from "@/lib/calendar";
import { Button } from "@/components/ui/Button";
import { RsvpModal } from "./RsvpModal";

type Filter = "All" | WorkshopCategory;

type Props = {
  workshops: WorkshopWithSpots[];
  showFilters?: boolean;
};

export function WorkshopList({ workshops, showFilters = true }: Props) {
  const params = useSearchParams();
  const initial = (params.get("category") as Filter) || "All";
  const highlight = params.get("highlight");
  const [filter, setFilter] = useState<Filter>(
    WORKSHOP_CATEGORIES.includes(initial as WorkshopCategory) || initial === "All"
      ? initial
      : "All",
  );
  const [selected, setSelected] = useState<WorkshopWithSpots | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return workshops;
    return workshops.filter((w) => w.category === filter);
  }, [workshops, filter]);

  const filters: Filter[] = ["All", ...WORKSHOP_CATEGORIES];

  return (
    <div className="space-y-6">
      {showFilters ? (
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter workshops by category"
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "tap-target rounded-md border px-4 text-base font-semibold transition-colors",
                filter === f
                  ? "border-cedar bg-cedar text-parchment"
                  : "border-line bg-parchment text-charcoal hover:border-cedar",
              )}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="border-t border-line py-8 text-muted">
          No upcoming gatherings in this category yet. Join the mailing list to hear about the next
          gathering.
        </p>
      ) : (
        <ul className="divide-y divide-line">
          {filtered.map((workshop) => {
            const isHighlight = highlight === workshop.id;
            const badge = openGatheringBadge(workshop);
            return (
              <li
                key={workshop.id}
                id={`workshop-${workshop.id}`}
                className={cn(
                  "flex flex-col gap-4 py-6 sm:flex-row sm:items-start sm:justify-between",
                  isHighlight && "rounded-md bg-sand/80 px-3",
                )}
              >
                <div className="space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-wide text-moss">
                    {workshop.category}
                  </p>
                  <h3 className="font-display text-2xl text-charcoal">{workshop.title}</h3>
                  <p className="text-base text-muted">
                    {formatWorkshopRange(workshop.event_date, workshop.ends_at)}
                  </p>
                  <p className="text-base text-muted">{workshop.location}</p>
                  <p className="max-w-2xl text-base text-charcoal">{workshop.description}</p>
                  {badge ? (
                    <p className="inline-flex items-center rounded-md border border-moss/30 bg-moss/10 px-3 py-1 text-sm font-semibold text-moss">
                      {badge}
                    </p>
                  ) : (
                    <p className="text-base font-semibold text-cedar">
                      {workshop.spots_remaining > 0
                        ? `${workshop.spots_remaining} spot${workshop.spots_remaining === 1 ? "" : "s"} remaining`
                        : "Full — waitlist available"}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 flex-col gap-2 self-start sm:items-end">
                  <Button type="button" onClick={() => setSelected(workshop)}>
                    RSVP
                  </Button>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => downloadIcsFile(workshop)}
                    >
                      Add .ics
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() =>
                        window.open(
                          buildGoogleCalendarUrl(workshop),
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                    >
                      Google Calendar
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <RsvpModal
        workshop={selected}
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
