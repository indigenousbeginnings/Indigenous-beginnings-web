import { Suspense } from "react";
import { Button } from "@/components/ui/Button";
import { WorkshopMonthCalendar } from "@/components/home/WorkshopMonthCalendar";
import { getUpcomingWorkshops } from "@/lib/workshops";
import { formatWorkshopDate, formatWorkshopTime } from "@/lib/utils";

async function CalendarAndList() {
  const workshops = await getUpcomingWorkshops(4);
  const eventDates = workshops.map((w) => w.event_date);

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-start">
      <WorkshopMonthCalendar eventDates={eventDates} />

      <div>
        <h3 className="font-display text-2xl text-charcoal sm:text-3xl">
          Upcoming Workshops
        </h3>
        <p className="mt-2 text-base text-muted">
          Adults and elders learning ancestral skills alongside community culture bearers.
        </p>

        {workshops.length === 0 ? (
          <p className="mt-6 border-t border-line py-6 text-muted">
            No upcoming workshops are listed yet. Join the listserv in the footer to hear about the
            next gathering.
          </p>
        ) : (
          <ul className="mt-6 divide-y divide-line">
            {workshops.map((workshop) => (
              <li key={workshop.id} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-moss">
                    {workshop.category}
                  </p>
                  <h4 className="mt-1 font-display text-xl text-charcoal">{workshop.title}</h4>
                  <p className="mt-1 text-base text-muted">
                    {formatWorkshopDate(workshop.event_date)}
                    {formatWorkshopTime(workshop.event_date)
                      ? ` · ${formatWorkshopTime(workshop.event_date)}`
                      : ""}
                  </p>
                  <p className="text-base text-muted">{workshop.location}</p>
                </div>
                <Button href="/workshops" className="shrink-0 self-start sm:self-center">
                  View &amp; RSVP
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function UpcomingSkeleton() {
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-2">
      <div className="h-80 animate-pulse rounded-2xl bg-sand/80" />
      <div className="space-y-4">
        <div className="h-8 w-2/3 animate-pulse rounded bg-sand/80" />
        <div className="h-24 animate-pulse rounded bg-sand/60" />
        <div className="h-24 animate-pulse rounded bg-sand/60" />
      </div>
    </div>
  );
}

export function UpcomingPreview() {
  return (
    <section
      className="bg-cream px-4 py-16 sm:px-6 sm:py-20"
      aria-labelledby="upcoming-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 id="upcoming-heading" className="font-display text-3xl text-charcoal sm:text-4xl">
            Gather With Us
          </h2>
          <p className="mt-3 text-lg text-muted">
            Check the month ahead and RSVP for workshops across Tulalip and Nooksack.
          </p>
        </div>

        <Suspense fallback={<UpcomingSkeleton />}>
          <CalendarAndList />
        </Suspense>
      </div>
    </section>
  );
}
