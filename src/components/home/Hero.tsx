import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { galleryPublicPath } from "@/lib/gallery-url";

export function Hero() {
  return (
    <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden">
      <Image
        src={galleryPublicPath("community.jpg")}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/55 to-forest/85"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/35 via-transparent to-charcoal/30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
        <h1 className="animate-fade-up font-display text-5xl leading-none text-white sm:text-6xl md:text-7xl">
          {SITE_NAME}
        </h1>
        <p className="animate-fade-up-delay mt-5 max-w-2xl text-lg text-white/92 sm:text-xl">
          {SITE_TAGLINE}
        </p>
        <div className="animate-fade-up-delay-2 mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
          <Button href="/workshops" className="bg-ochre hover:bg-cedar">
            Upcoming Workshops
          </Button>
          <Button href="/donate" variant="outline">
            Support Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
