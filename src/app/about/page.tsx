import type { Metadata } from "next";
import { ABOUT } from "@/lib/content";
import { SHOW_BOARD_PROFILES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: ABOUT.mission,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">About Us</h1>

      <section className="mt-10" aria-labelledby="our-story-heading">
        <h2 id="our-story-heading" className="font-display text-3xl text-charcoal">
          Our Story
        </h2>
        <div className="mt-4 space-y-4">
          {ABOUT.story.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="our-mission-heading">
        <h2 id="our-mission-heading" className="font-display text-3xl text-charcoal">
          Our Mission
        </h2>
        <p className="mt-4 text-lg text-charcoal">{ABOUT.mission}</p>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="our-vision-heading">
        <h2 id="our-vision-heading" className="font-display text-3xl text-charcoal">
          Our Vision
        </h2>
        <p className="mt-4 text-lg text-charcoal">{ABOUT.vision}</p>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="our-values-heading">
        <h2 id="our-values-heading" className="font-display text-3xl text-charcoal">
          Our Values
        </h2>
        <ul className="mt-5 space-y-5">
          {ABOUT.values.map((value) => (
            <li key={value.title} className="border-l-4 border-cedar pl-4">
              <h3 className="font-display text-2xl text-charcoal">{value.title}</h3>
              <p className="mt-2 text-lg text-charcoal">{value.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-line pt-8" aria-labelledby="founder-heading">
        <h2 id="founder-heading" className="font-display text-3xl text-charcoal">
          Meet Our Founder
        </h2>
        <div className="mt-4 space-y-4">
          {ABOUT.founder.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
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
