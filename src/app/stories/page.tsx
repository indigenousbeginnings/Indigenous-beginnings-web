import type { Metadata } from "next";
import Image from "next/image";
import {
  HELD_PARTICIPANT_STORIES,
  PUBLISHED_STORIES,
  STORIES_INTRO,
} from "@/lib/content";
import { galleryPublicPath } from "@/lib/gallery-url";
import { SHOW_UNVERIFIED_PARTICIPANT_STORIES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Community Impact & Stories",
  description: STORIES_INTRO,
};

export default function StoriesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">
        Community Impact &amp; Stories
      </h1>

      <section className="mt-10" aria-labelledby="community-impact-heading">
        <h2 id="community-impact-heading" className="font-display text-3xl text-charcoal">
          Community Impact
        </h2>
        <p className="mt-4 text-lg text-charcoal">{STORIES_INTRO}</p>
      </section>

      <section className="mt-12" aria-labelledby="recent-stories-heading">
        <h2 id="recent-stories-heading" className="font-display text-3xl text-charcoal">
          Recent Stories
        </h2>
        <div className="mt-8 space-y-12">
          {PUBLISHED_STORIES.map((story) => (
            <article key={story.id} id={story.id} aria-labelledby={`${story.id}-heading`}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={galleryPublicPath(story.image)}
                  alt={story.imageAlt}
                  fill
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
              <h3 id={`${story.id}-heading`} className="mt-5 font-display text-2xl text-charcoal">
                {story.title}
              </h3>
              <p className="mt-3 text-lg text-charcoal">{story.body}</p>
            </article>
          ))}

          {SHOW_UNVERIFIED_PARTICIPANT_STORIES
            ? HELD_PARTICIPANT_STORIES.map((story) => (
                <article key={story.id} id={story.id}>
                  <h3 className="font-display text-2xl text-charcoal">{story.title}</h3>
                </article>
              ))
            : null}
        </div>
      </section>
    </div>
  );
}
