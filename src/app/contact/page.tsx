import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ListservForm } from "@/components/forms/ListservForm";
import { CONTACT_EMAIL, SERVICE_AREAS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Listserv",
  description: "Contact Indigenous Beginnings or join the workshop listserv.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-moss">Connect</p>
      <h1 className="mt-2 font-display text-4xl text-cedar sm:text-5xl">
        Contact &amp; Listserv
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Reach Stephanie and the Indigenous Beginnings team, or sign up for workshop announcements.
      </p>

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
          <div>
            <p className="font-semibold text-charcoal">Service areas</p>
            <ul className="mt-1 text-base text-muted">
              {SERVICE_AREAS.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-line pt-6">
            <h3 className="font-display text-xl text-charcoal">Send an inquiry</h3>
            <p className="mt-2 mb-4 text-base text-muted">
              Messages are emailed to Stephanie via Resend.
            </p>
            <ContactForm />
          </div>
        </section>

        <section
          aria-labelledby="listserv-heading"
          className="h-fit rounded-md border border-line bg-sand/50 p-5 sm:p-6"
        >
          <h2 id="listserv-heading" className="font-display text-2xl text-charcoal">
            Workshop listserv
          </h2>
          <p className="mt-2 mb-4 text-base text-muted">
            Standalone signup for upcoming workshop announcements. Unsubscribe anytime from email
            links.
          </p>
          <ListservForm />
        </section>
      </div>
    </div>
  );
}
