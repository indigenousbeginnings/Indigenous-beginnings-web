import { Button } from "@/components/ui/Button";
import { ListservForm } from "@/components/forms/ListservForm";
import { HOME } from "@/lib/content";

export function GetInvolved() {
  return (
    <>
      <section className="bg-forest px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="support-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="support-heading" className="font-display text-3xl text-white sm:text-4xl">
            Support Our Work
          </h2>
          <p className="mt-5 text-lg text-white">{HOME.supportBody}</p>
          <Button href="/get-involved#salmon-circle" variant="light" className="mt-8">
            Make a Donation
          </Button>
        </div>
      </section>

      <section className="bg-cream px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="stay-connected-heading">
        <div className="mx-auto max-w-xl">
          <h2 id="stay-connected-heading" className="font-display text-3xl text-charcoal sm:text-4xl">
            Stay Connected
          </h2>
          <p className="mt-4 text-lg text-charcoal">{HOME.stayConnected}</p>
          <div className="mt-6">
            <ListservForm compact source="home-stay-connected" submitLabel="Join Our Mailing List" />
          </div>
        </div>
      </section>
    </>
  );
}
