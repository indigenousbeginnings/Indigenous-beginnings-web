import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FOUNDED, SITE_NAME } from "@/lib/constants";
import { galleryPublicPath } from "@/lib/gallery-url";

export function StoryBand() {
  return (
    <section
      className="grid lg:grid-cols-2"
      aria-labelledby="story-heading"
    >
      <div className="flex items-center bg-cedar px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-xl">
          <h2
            id="story-heading"
            className="font-display text-3xl text-white sm:text-4xl"
          >
            Rooted in Homeland &amp; Community
          </h2>
          <p className="mt-5 text-lg text-white/92">
            {SITE_NAME} was founded in {FOUNDED} by Stephanie Cultee in the Tulalip and Nooksack
            communities of Washington. We create welcoming spaces for adults and elders to learn
            ancestral skills alongside culture bearers — reconnecting Indigenous people with their
            homelands through stewardship and intergenerational learning.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href="/about"
              className="bg-white text-cedar hover:bg-sand hover:text-cedar-deep"
            >
              About Our Story
            </Button>
            <Button href="/gallery" variant="outline">
              Photo Archive
            </Button>
          </div>
        </div>
      </div>

      <div className="relative min-h-[320px] lg:min-h-full">
        <Image
          src={galleryPublicPath("Intergenerational Cedar Rose Weaving.jpeg")}
          alt="Intergenerational cedar rose weaving workshop"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
