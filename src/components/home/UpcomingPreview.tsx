import Link from "next/link";
import { Suspense } from "react";
import { ListservForm } from "@/components/forms/ListservForm";
import { WorkshopList } from "@/components/workshops/WorkshopList";
import { WorkshopCardSkeleton } from "@/components/ui/Skeleton";
import { getUpcomingWorkshops } from "@/lib/workshops";

async function UpcomingInner() {
  const workshops = await getUpcomingWorkshops(3);
  return <WorkshopList workshops={workshops} showFilters={false} />;
}

export function UpcomingPreview() {
  return (
    <section
      className="border-y border-line bg-sand/40 texture-band"
      aria-labelledby="upcoming-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="upcoming-heading" className="font-display text-3xl text-charcoal sm:text-4xl">
              Upcoming workshops
            </h2>
            <p className="mt-2 max-w-xl text-lg text-muted">
              Adults and elders learning ancestral skills alongside community culture bearers.
            </p>
          </div>
          <Link
            href="/workshops"
            className="tap-target inline-flex items-center font-semibold text-cedar underline-offset-4 hover:underline"
          >
            View full calendar
          </Link>
        </div>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="space-y-6">
                <WorkshopCardSkeleton />
                <WorkshopCardSkeleton />
                <WorkshopCardSkeleton />
              </div>
            }
          >
            <UpcomingInner />
          </Suspense>
        </div>

        <div className="mt-12 rounded-md border border-line bg-parchment/80 p-5 sm:p-6">
          <h3 className="font-display text-2xl text-charcoal">Join Our Workshop Listserv</h3>
          <p className="mt-2 mb-4 text-base text-muted">
            Get notified about new gatherings in Tulalip and Nooksack.
          </p>
          <ListservForm compact />
        </div>
      </div>
    </section>
  );
}
