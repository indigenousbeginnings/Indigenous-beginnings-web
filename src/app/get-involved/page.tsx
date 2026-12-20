import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import {
  DONATION_FALLBACK,
  GET_INVOLVED,
  SALMON_CIRCLE,
  SALMON_CIRCLE_NOTE,
} from "@/lib/content";
import { donationPlatformUrl, SHOW_SUPPORTERS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Get Involved",
  description: GET_INVOLVED.support[0],
};

export default function GetInvolvedPage() {
  const donationUrl = donationPlatformUrl();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">Get Involved</h1>

      <section className="mt-10" aria-labelledby="support-our-work-heading">
        <h2 id="support-our-work-heading" className="font-display text-3xl text-charcoal">
          Support Our Work
        </h2>
        <div className="mt-4 space-y-4">
          {GET_INVOLVED.support.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section
        id="salmon-circle"
        className="mt-12 border-t border-line pt-10"
        aria-labelledby="salmon-circle-heading"
      >
        <h2 id="salmon-circle-heading" className="font-display text-3xl text-charcoal">
          The Salmon Circle: Supporting Every Stage of Growth
        </h2>
        <div className="mt-4 space-y-4">
          {GET_INVOLVED.salmonCircle.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Reserved for future commissioned Indigenous Salmon Life Cycle artwork. */}
        <div id="salmon-circle-artwork" hidden />

        <div className="mt-8 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Salmon Circle giving levels</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="py-3 pr-4 font-semibold text-charcoal">
                  Level
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold text-charcoal">
                  Amount
                </th>
                <th scope="col" className="py-3 font-semibold text-charcoal">
                  Meaning
                </th>
              </tr>
            </thead>
            <tbody>
              {SALMON_CIRCLE.map((level) => (
                <tr key={level.name} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-semibold text-charcoal">
                    {level.name}
                  </th>
                  <td className="py-3 pr-4 text-charcoal">{level.amount}</td>
                  <td className="py-3 text-charcoal">{level.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-8 grid gap-4 md:hidden">
          {SALMON_CIRCLE.map((level) => (
            <li key={level.name} className="rounded-xl border border-line bg-cream p-4">
              <p className="font-display text-xl text-cedar">{level.name}</p>
              <p className="mt-1 font-semibold text-charcoal">{level.amount}</p>
              <p className="mt-1 text-charcoal">{level.meaning}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-lg text-charcoal">{SALMON_CIRCLE_NOTE}</p>

        <div className="mt-6">
          {donationUrl ? (
            <Button href={donationUrl}>Donate</Button>
          ) : (
            <p className="rounded-md border border-line bg-cream p-4 text-lg text-charcoal" role="note">
              {DONATION_FALLBACK}
            </p>
          )}
        </div>
      </section>

      <section className="mt-12 border-t border-line pt-10" aria-labelledby="volunteer-heading">
        <h2 id="volunteer-heading" className="font-display text-3xl text-charcoal">
          Volunteer With Us
        </h2>
        <div className="mt-4 space-y-4">
          {GET_INVOLVED.volunteer.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
        <Button href="/contact?reason=volunteer" className="mt-5">
          Become a Volunteer
        </Button>
      </section>

      <section className="mt-12 border-t border-line pt-10" aria-labelledby="share-knowledge-heading">
        <h2 id="share-knowledge-heading" className="font-display text-3xl text-charcoal">
          Share Your Knowledge
        </h2>
        <div className="mt-4 space-y-4">
          {GET_INVOLVED.shareKnowledge.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
        <Button href="/contact?reason=educator" className="mt-5">
          Connect With Us
        </Button>
      </section>

      <section className="mt-12 border-t border-line pt-10" aria-labelledby="partner-heading">
        <h2 id="partner-heading" className="font-display text-3xl text-charcoal">
          Partner With Us
        </h2>
        <div className="mt-4 space-y-4">
          {GET_INVOLVED.partner.map((paragraph) => (
            <p key={paragraph} className="text-lg text-charcoal">
              {paragraph}
            </p>
          ))}
        </div>
        <Button href="/contact?reason=partner" className="mt-5">
          Explore a Partnership
        </Button>
      </section>

      {SHOW_SUPPORTERS ? (
        <section className="mt-12 border-t border-line pt-10" aria-labelledby="supporters-heading">
          <h2 id="supporters-heading" className="font-display text-3xl text-charcoal">
            Our Supporters
          </h2>
        </section>
      ) : null}
    </div>
  );
}
