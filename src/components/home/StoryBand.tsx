import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { HOME } from "@/lib/content";
import { galleryPublicPath } from "@/lib/gallery-url";

export function StoryBand() {
  return (
    <section className="grid lg:grid-cols-2" aria-labelledby="featured-story-heading">
      <div className="flex items-center bg-cedar px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">Featured Story</p>
          <h2 id="featured-story-heading" className="mt-2 font-display text-3xl text-white sm:text-4xl">
            {HOME.featuredStoryTitle}
          </h2>
          <p className="mt-5 text-lg text-white">{HOME.featuredStoryBody}</p>
          <div className="mt-8">
            <Button href="/stories#reawakening-weaving" variant="light">
              {HOME.featuredStoryTitle}
            </Button>
          </div>
        </div>
      </div>

      <div className="relative min-h-[320px] lg:min-h-full">
        <Image
          src={galleryPublicPath("Coast Salish Upright Loom & Wool Weaving.jpeg")}
          alt="Wool weaving during an Indigenous Beginnings gathering"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
