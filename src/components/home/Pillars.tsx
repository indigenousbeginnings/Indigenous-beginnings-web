import Link from "next/link";
import { PILLARS } from "@/lib/constants";

export function Pillars() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="pillars-heading">
      <div className="max-w-2xl">
        <h2 id="pillars-heading" className="font-display text-3xl text-charcoal sm:text-4xl">
          Three ways we gather
        </h2>
        <p className="mt-3 text-lg text-muted">
          Place-based cultural education rooted in Coast Salish homelands — woven, harvested, and
          shared across generations.
        </p>
      </div>

      <ul className="mt-10 grid gap-10 md:grid-cols-3">
        {PILLARS.map((pillar, index) => (
          <li key={pillar.title} className="border-t border-line pt-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-moss">
              0{index + 1}
            </p>
            <h3 className="mt-2 font-display text-2xl text-cedar">{pillar.title}</h3>
            <p className="mt-3 text-base text-charcoal">{pillar.description}</p>
            <Link
              href={pillar.href}
              className="tap-target mt-4 inline-flex items-center text-base font-semibold text-cedar underline-offset-4 hover:underline"
            >
              See related workshops
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
