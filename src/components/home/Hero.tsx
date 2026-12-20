import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { HOME, SLOGAN } from "@/lib/content";
import { galleryPublicPath } from "@/lib/gallery-url";

export function Hero() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden">
      <Image
        src={galleryPublicPath("community.jpg")}
        alt="Indigenous Beginnings community members gathered after a workshop"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/60 to-forest/85"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-charcoal/35"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
        <h1 className="animate-fade-up font-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl">
          {HOME.headline}
        </h1>
        <p className="animate-fade-up-delay mt-5 max-w-2xl text-lg text-white sm:text-xl">
          {HOME.subheadline}
        </p>
        <p className="mt-4 text-base tracking-wide text-white">{SLOGAN}</p>
        <div className="animate-fade-up-delay-2 mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
          <Button href="/gatherings" className="bg-cedar hover:bg-cedar-deep">
            Explore Our Gatherings
          </Button>
          <Button href="/get-involved#salmon-circle" variant="outline">
            Support Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
