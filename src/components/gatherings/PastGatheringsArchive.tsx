import Image from "next/image";
import { formatInTimeZone } from "date-fns-tz";
import { GATHERINGS } from "@/lib/content";
import { galleryPublicPath } from "@/lib/gallery-url";
import type { WorkshopWithSpots } from "@/lib/types";
import { formatWorkshopDate } from "@/lib/utils";

type ArchiveItem = {
  id: string;
  title: string;
  eventDate: string;
  summary: string;
  images: { filename: string; alt: string }[];
};

function yearOf(iso: string) {
  try {
    return formatInTimeZone(iso, "America/Los_Angeles", "yyyy");
  } catch {
    return "2026";
  }
}

function isDecemberElevenGathering(workshop: WorkshopWithSpots) {
  const day = formatInTimeZone(workshop.event_date, "America/Los_Angeles", "yyyy-MM-dd");
  return day === "2026-12-11" || /alder cone/i.test(workshop.title);
}

export function PastGatheringsArchive({ workshops }: { workshops: WorkshopWithSpots[] }) {
  const items: ArchiveItem[] = workshops.map((workshop) => {
    const approved = isDecemberElevenGathering(workshop);
    return {
      id: workshop.id,
      title: approved ? "Alder Cone Gathering" : workshop.title,
      eventDate: workshop.event_date,
      summary: approved ? GATHERINGS.pastArchiveSummary : workshop.description,
      images: approved ? [...GATHERINGS.pastArchiveImages] : [],
    };
  });

  const hasDecemberEleven = workshops.some(isDecemberElevenGathering);
  if (!hasDecemberEleven) {
    items.push({
      id: "archive-alder-cone-2026",
      title: "Alder Cone Gathering",
      eventDate: "2026-12-11T12:30:00-08:00",
      summary: GATHERINGS.pastArchiveSummary,
      images: [...GATHERINGS.pastArchiveImages],
    });
  }

  const byYear = new Map<string, ArchiveItem[]>();
  for (const item of items.sort((a, b) => +new Date(b.eventDate) - +new Date(a.eventDate))) {
    const year = yearOf(item.eventDate);
    const list = byYear.get(year) ?? [];
    list.push(item);
    byYear.set(year, list);
  }

  const years = [...byYear.keys()].sort((a, b) => Number(b) - Number(a));

  return (
    <section className="mt-16" aria-labelledby="past-gatherings-heading">
      <h2 id="past-gatherings-heading" className="font-display text-3xl text-charcoal">
        Past Gatherings
      </h2>

      {years.map((year) => (
        <section key={year} className="mt-8" aria-labelledby={`past-${year}-heading`}>
          <h3 id={`past-${year}-heading`} className="font-display text-2xl text-cedar">
            {year}
          </h3>
          <ul className="mt-5 space-y-10">
            {(byYear.get(year) ?? []).map((item) => (
              <li key={item.id} className="border-t border-line pt-6">
                <h4 className="font-display text-2xl text-charcoal">{item.title}</h4>
                <p className="mt-1 text-base text-muted">{formatWorkshopDate(item.eventDate)}</p>
                <p className="mt-3 max-w-3xl text-base text-charcoal">{item.summary}</p>
                {item.images.length > 0 ? (
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {item.images.slice(0, 3).map((image) => (
                      <li key={image.filename} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                        <Image
                          src={galleryPublicPath(image.filename)}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
