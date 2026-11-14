import type { Metadata } from "next";
import Link from "next/link";
import { FOUNDED, NEWS_LINKS, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `The story of ${SITE_NAME} — founded ${FOUNDED} in Tulalip and Nooksack, WA.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-moss">About us</p>
      <h1 className="mt-2 font-display text-4xl text-cedar sm:text-5xl">
        A welcoming space for ancestral skills
      </h1>
      <p className="mt-6 text-lg text-charcoal">
        Indigenous Beginnings was founded in {FOUNDED} by Stephanie Cultee in the Tulalip and
        Nooksack communities of Washington. We create a welcoming space for adults and elders to
        learn ancestral skills alongside community culture bearers — reconnecting Indigenous people
        with their ancestral homelands through place-based cultural education, stewardship, and
        intergenerational learning.
      </p>
      <p className="mt-4 text-lg text-charcoal">
        From cedar bark and Coast Salish wool weaving to plant medicine harvests and salmon smoking,
        our gatherings honor living knowledge and the relationships that keep it strong.
      </p>

      <section className="mt-12 border-t border-line pt-10" aria-labelledby="impact-heading">
        <h2 id="impact-heading" className="font-display text-3xl text-charcoal">
          Impact highlights
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          <li className="border-l-4 border-cedar pl-4">
            <p className="font-display text-4xl text-cedar">44+</p>
            <p className="mt-1 text-base text-muted">Community workshops hosted since 2021</p>
          </li>
          <li className="border-l-4 border-moss pl-4">
            <p className="font-display text-4xl text-moss">Generations</p>
            <p className="mt-1 text-base text-muted">
              Intergenerational knowledge carried forward with elders and culture bearers
            </p>
          </li>
        </ul>
      </section>

      <section className="mt-12 border-t border-line pt-10" aria-labelledby="news-heading">
        <h2 id="news-heading" className="font-display text-3xl text-charcoal">
          In the News
        </h2>
        <p className="mt-3 text-base text-muted">
          Highlights from Tulalip News coverage of our community work.
        </p>
        <ul className="mt-6 space-y-6">
          {NEWS_LINKS.map((item) => (
            <li key={item.title} className="border-t border-line pt-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-moss">
                {item.outlet}
              </p>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-display text-2xl text-cedar underline-offset-4 hover:underline"
              >
                {item.title}
              </a>
              <p className="mt-2 text-base text-charcoal">{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 text-base text-muted">
        Ready to gather with us?{" "}
        <Link href="/workshops" className="font-semibold text-cedar underline-offset-4 hover:underline">
          Browse upcoming workshops
        </Link>{" "}
        or{" "}
        <Link href="/contact" className="font-semibold text-cedar underline-offset-4 hover:underline">
          get in touch
        </Link>
        .
      </p>
    </div>
  );
}
