import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PILLARS } from "@/lib/constants";
import { galleryPublicPath } from "@/lib/gallery-url";

export function Pillars() {
  return (
    <section
      className="bg-cream px-4 py-16 sm:px-6 sm:py-20"
      aria-labelledby="pillars-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pillars-heading"
            className="font-display text-3xl text-charcoal sm:text-4xl"
          >
            Three Ways We Gather
          </h2>
          <p className="mt-3 text-lg text-muted">
            Place-based cultural education rooted in Coast Salish homelands — woven, harvested, and
            shared across generations.
          </p>
        </div>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <li
              key={pillar.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(24,54,42,0.08)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={galleryPublicPath(pillar.image)}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl text-cedar">{pillar.title}</h3>
                <p className="mt-3 flex-1 text-base text-charcoal">{pillar.description}</p>
                <Button href={pillar.href} className="mt-5 self-start">
                  {pillar.cta}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
