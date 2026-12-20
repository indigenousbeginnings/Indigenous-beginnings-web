import type { Metadata } from "next";
import { ABOUT, HOME } from "@/lib/content";
import { SHOW_BOARD_PROFILES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: HOME.whoWeAre,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">About Us</h1>

      <section className="mt-10" aria-labelledby="our-story-heading">
        <h2 id="our-story-heading" className="font-display text-3xl text-charcoal">
          Our Story
        </h2>
        <p className="mt-4 text-lg text-charcoal">{HOME.whoWeAre}</p>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="our-values-heading">
        <h2 id="our-values-heading" className="font-display text-3xl text-charcoal">
          Our Values
        </h2>
        <ul className="mt-5 space-y-3">
          {ABOUT.values.map((value) => (
            <li key={value} className="border-l-4 border-cedar pl-4 text-lg text-charcoal">
              {value}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="founder-heading">
        <h2 id="founder-heading" className="font-display text-3xl text-charcoal">
          Meet Our Founder
        </h2>
        <p className="mt-4 text-lg font-semibold text-charcoal">{ABOUT.founderName}</p>
        <ul className="mt-3 space-y-2 text-lg text-charcoal">
          {ABOUT.founderDetails.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </section>

      {SHOW_BOARD_PROFILES ? (
        <section className="mt-10 border-t border-line pt-8" aria-labelledby="board-heading">
          <h2 id="board-heading" className="font-display text-3xl text-charcoal">
            Board
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {ABOUT.boardProfiles.map((profile) => (
              <li key={profile.name} className="rounded-md border border-line bg-cream p-4">
                <p className="font-display text-xl text-charcoal">{profile.name}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
