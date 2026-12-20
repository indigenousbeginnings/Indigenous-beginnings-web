import { HOME } from "@/lib/content";

export function WhoWeAre() {
  return (
    <section className="bg-cream px-4 py-16 sm:px-6 sm:py-20" aria-labelledby="who-we-are-heading">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="who-we-are-heading" className="font-display text-3xl text-charcoal sm:text-4xl">
          Who We Are
        </h2>
        <p className="mt-5 text-lg text-charcoal">{HOME.whoWeAre}</p>
      </div>
    </section>
  );
}
