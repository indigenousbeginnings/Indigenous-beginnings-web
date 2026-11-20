import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Indigenous Beginnings — cedar, wool, hides, natural dyes, and elder honorariums.",
};

function isLiveZeffyUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Placeholder / unset defaults that are not a real donation form
  if (
    trimmed === "https://www.zeffy.com" ||
    trimmed === "https://www.zeffy.com/" ||
    trimmed === "https://zeffy.com" ||
    trimmed === "https://zeffy.com/"
  ) {
    return false;
  }
  return true;
}

export default function DonatePage() {
  const zeffyUrl = process.env.NEXT_PUBLIC_ZEFFY_URL;
  const hasZeffy = isLiveZeffyUrl(zeffyUrl);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-moss">Give</p>
      <h1 className="mt-2 font-display text-4xl text-cedar sm:text-5xl">Support Our Work</h1>
      <p className="mt-6 text-lg text-charcoal">
        Your gift helps Indigenous Beginnings provide materials and honor culture bearers so
        community members can learn ancestral skills without cost barriers.
      </p>

      <ul className="mt-8 space-y-4 text-lg text-charcoal">
        <li className="border-l-4 border-cedar pl-4">
          Cedar, wool, and hides for weaving and traditional arts
        </li>
        <li className="border-l-4 border-moss pl-4">
          Natural dye harvesting and plant medicine supplies
        </li>
        <li className="border-l-4 border-cedar pl-4">
          Elder honorariums that respect knowledge keepers’ time and teaching
        </li>
      </ul>

      <div className="mt-10 rounded-md border border-line bg-sand/60 p-6 texture-band">
        <h2 className="font-display text-2xl text-charcoal">
          {hasZeffy ? "Donate with 0% fees via Zeffy" : "How to donate"}
        </h2>
        <p className="mt-3 text-base text-muted">
          Indigenous Beginnings is a registered 501(c)(3) nonprofit. Donations support grassroots
          cultural education in Tulalip and Nooksack, WA.
        </p>
        {hasZeffy ? (
          <div className="mt-6 space-y-4">
            <Button href={zeffyUrl} variant="primary" className="w-full sm:w-auto">
              Donate with 0% Fees via Zeffy
            </Button>
            <div className="overflow-hidden rounded-md border border-line bg-parchment">
              <iframe
                title="Zeffy donation form"
                src={zeffyUrl}
                className="h-[640px] w-full"
                loading="lazy"
              />
            </div>
          </div>
        ) : (
          <div
            className="mt-6 rounded-md border border-moss/25 bg-parchment/90 p-5"
            role="note"
          >
            <p className="text-lg text-charcoal">
              Our online donation form is being set up. To give in the meantime, please email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-cedar underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              and we’ll share the best way to support this work.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
