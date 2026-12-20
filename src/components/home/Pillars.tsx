import Image from "next/image";
import Link from "next/link";
import { WORK_AREAS } from "@/lib/content";
import { galleryPublicPath } from "@/lib/gallery-url";

export function Pillars() {
  return (
    <section className="bg-parchment px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="our-work-heading">
      <div className="mx-auto max-w-6xl">
        <h2
          id="our-work-heading"
          className="text-center font-display text-3xl text-charcoal sm:text-4xl"
        >
          Our Work
        </h2>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {WORK_AREAS.map((area) => (
            <li
              key={area.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(24,54,42,0.08)]"
            >
              <Link href={`/our-work#${area.id}`} className="flex flex-1 flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={galleryPublicPath(area.image)}
                    alt={area.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl text-cedar">{area.title}</h3>
                  <p className="mt-3 flex-1 text-base text-charcoal">{area.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
