import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { ListservForm } from "@/components/forms/ListservForm";
import { HOME } from "@/lib/content";
import { getUpcomingWorkshops } from "@/lib/workshops";
import { formatWorkshopDate, formatWorkshopTime } from "@/lib/utils";

async function UpcomingList() {
  const workshops = await getUpcomingWorkshops(4);

  if (workshops.length === 0) {
    return (
      <div className="mt-8 max-w-xl">
        <p className="text-lg text-charcoal">{HOME.upcomingEmpty}</p>
        <p className="mt-3 text-base text-charcoal">{HOME.stayConnected}</p>
        <div className="mt-5">
          <ListservForm compact source="home-upcoming" submitLabel="Join Our Mailing List" />
        </div>
        <Button href="/gatherings" className="mt-6">
          View Upcoming Gatherings
        </Button>
      </div>
    );
  }

  return (
    <ul className="mt-8 divide-y divide-line">
      {workshops.map((workshop) => (
        <li
          key={workshop.id}
          className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h3 className="font-display text-xl text-charcoal">{workshop.title}</h3>
            <p className="mt-1 text-base text-muted">
              {formatWorkshopDate(workshop.event_date)}
              {formatWorkshopTime(workshop.event_date)
                ? ` · ${formatWorkshopTime(workshop.event_date)}`
                : ""}
            </p>
            <p className="text-base text-muted">{workshop.location}</p>
          </div>
          <Button href="/gatherings" className="shrink-0 self-start sm:self-center">
            View Upcoming Gatherings
          </Button>
        </li>
      ))}
    </ul>
  );
}

export function UpcomingPreview() {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="upcoming-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="upcoming-heading" className="font-display text-3xl text-charcoal sm:text-4xl">
          Upcoming Gatherings
        </h2>
        <Suspense
          fallback={<div className="mt-8 h-32 animate-pulse rounded-2xl bg-sand/80" aria-hidden="true" />}
        >
          <UpcomingList />
        </Suspense>
      </div>
    </section>
  );
}
