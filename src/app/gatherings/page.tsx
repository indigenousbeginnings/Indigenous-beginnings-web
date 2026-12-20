import type { Metadata } from "next";
import { Suspense } from "react";
import { ListservForm } from "@/components/forms/ListservForm";
import { PastGatheringsArchive } from "@/components/gatherings/PastGatheringsArchive";
import { WorkshopCardSkeleton } from "@/components/ui/Skeleton";
import { WorkshopList } from "@/components/workshops/WorkshopList";
import { GATHERINGS } from "@/lib/content";
import { getPastWorkshops, getUpcomingWorkshops } from "@/lib/workshops";

export const metadata: Metadata = {
  title: "Gatherings",
  description: "Upcoming and past Indigenous Beginnings gatherings.",
};

export const instant = false;

async function UpcomingGatherings() {
  const workshops = await getUpcomingWorkshops();
  if (workshops.length === 0) {
    return (
      <div className="mt-6 max-w-2xl">
        <p className="text-lg text-charcoal">{GATHERINGS.upcomingEmpty}</p>
        <div className="mt-5">
          <ListservForm compact source="gatherings" submitLabel="Join Our Mailing List" />
        </div>
      </div>
    );
  }
  return (
    <div className="mt-6">
      <WorkshopList workshops={workshops} />
    </div>
  );
}

async function PastArchive() {
  const past = await getPastWorkshops();
  return <PastGatheringsArchive workshops={past} />;
}

export default function GatheringsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">Gatherings</h1>

      <section className="mt-10" aria-labelledby="join-us-heading">
        <h2 id="join-us-heading" className="font-display text-3xl text-charcoal">
          Join Us
        </h2>
        <p className="mt-4 text-lg text-charcoal">{GATHERINGS.joinUs}</p>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="what-to-expect-heading">
        <h2 id="what-to-expect-heading" className="font-display text-3xl text-charcoal">
          What to Expect
        </h2>
        <div className="mt-4 space-y-4">
          {GATHERINGS.whatToExpect.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="registration-heading">
        <h2 id="registration-heading" className="font-display text-3xl text-charcoal">
          Registration
        </h2>
        <div className="mt-4 space-y-4">
          {GATHERINGS.registration.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="what-to-bring-heading">
        <h2 id="what-to-bring-heading" className="font-display text-3xl text-charcoal">
          What to Bring
        </h2>
        <p className="mt-4 text-lg text-charcoal">{GATHERINGS.whatToBring}</p>
      </section>

      <section className="mt-12 border-t border-line pt-10" aria-labelledby="upcoming-gatherings-heading">
        <h2 id="upcoming-gatherings-heading" className="font-display text-3xl text-charcoal">
          Upcoming Gatherings
        </h2>
        <Suspense
          fallback={
            <div className="mt-6 space-y-6">
              <WorkshopCardSkeleton />
              <WorkshopCardSkeleton />
            </div>
          }
        >
          <UpcomingGatherings />
        </Suspense>
      </section>

      <Suspense fallback={<div className="mt-16 h-40 animate-pulse rounded-2xl bg-sand/70" />}>
        <PastArchive />
      </Suspense>
    </div>
  );
}
