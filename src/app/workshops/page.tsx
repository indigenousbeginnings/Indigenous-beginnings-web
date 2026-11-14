import type { Metadata } from "next";
import { Suspense } from "react";
import { ListservForm } from "@/components/forms/ListservForm";
import { WorkshopList } from "@/components/workshops/WorkshopList";
import { WorkshopCardSkeleton } from "@/components/ui/Skeleton";
import { getUpcomingWorkshops } from "@/lib/workshops";

export const metadata: Metadata = {
  title: "Workshop Calendar",
  description: "Filterable workshop calendar with RSVP for Indigenous Beginnings gatherings.",
};

export const instant = false;

async function WorkshopsInner() {
  const workshops = await getUpcomingWorkshops();
  return <WorkshopList workshops={workshops} />;
}

export default function WorkshopsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-moss">Calendar</p>
      <h1 className="mt-2 font-display text-4xl text-cedar sm:text-5xl">
        Workshop Calendar &amp; RSVP
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Filter by category, check remaining spots, and RSVP. If a workshop is full, you’ll be placed
        on the waitlist automatically.
      </p>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="space-y-6">
              <WorkshopCardSkeleton />
              <WorkshopCardSkeleton />
              <WorkshopCardSkeleton />
            </div>
          }
        >
          <WorkshopsInner />
        </Suspense>
      </div>

      <div className="mt-14 rounded-md border border-line bg-sand/50 p-5 sm:p-6">
        <h2 className="font-display text-2xl text-charcoal">Join Our Workshop Listserv</h2>
        <p className="mt-2 mb-4 text-base text-muted">
          Prefer email updates when new workshops are posted?
        </p>
        <ListservForm compact />
      </div>
    </div>
  );
}
