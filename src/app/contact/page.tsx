import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ListservForm } from "@/components/forms/ListservForm";
import { SocialHandle } from "@/components/layout/SocialHandle";
import { CONTACT_EMAIL } from "@/lib/constants";
import { CONTACT } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: CONTACT.intro,
};

export const instant = false;

type Props = {
  searchParams: Promise<{ reason?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const { reason } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">Contact Us</h1>
      <p className="mt-5 max-w-3xl text-lg text-charcoal">{CONTACT.intro}</p>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="reach-heading" className="space-y-4">
          <h2 id="reach-heading" className="font-display text-2xl text-charcoal">
            Reach us
          </h2>
          <p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="tap-target inline-flex text-lg font-semibold text-cedar underline-offset-4 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="text-lg text-charcoal">
            <SocialHandle linkClassName="font-semibold text-cedar" />
          </p>

          <div className="border-t border-line pt-6">
            <h3 className="font-display text-xl text-charcoal">Send a message</h3>
            <div className="mt-4">
              <ContactForm defaultReason={reason} />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="mailing-list-heading"
          className="h-fit rounded-md border border-line bg-sand/50 p-5 sm:p-6"
        >
          <h2 id="mailing-list-heading" className="font-display text-2xl text-charcoal">
            Stay Connected
          </h2>
          <p className="mt-2 mb-4 text-base text-charcoal">{CONTACT.stayConnected}</p>
          <ListservForm source="contact" submitLabel="Join Our Mailing List" />
        </section>
      </div>
    </div>
  );
}
