import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WORK_AREAS } from "@/lib/content";
import { galleryPublicPath } from "@/lib/gallery-url";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "First Foods, Cultural Arts, Traditional Medicines, and Land & Water Stewardship.",
};

export default function OurWorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl text-cedar sm:text-5xl">Our Work</h1>

      <div className="mt-12 space-y-16">
        {WORK_AREAS.map((area) => (
          <section
            key={area.id}
            id={area.id}
            aria-labelledby={`${area.id}-heading`}
            className="grid gap-8 border-t border-line pt-10 lg:grid-cols-2 lg:items-center"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={galleryPublicPath(area.image)}
                alt={area.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 id={`${area.id}-heading`} className="font-display text-3xl text-charcoal">
                {area.title}
              </h2>
              <div className="mt-4 space-y-4">
                {area.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lg text-charcoal">
                    {paragraph}
                  </p>
                ))}
              </div>
              <ul className="mt-5 space-y-2">
                {area.related.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-semibold text-cedar underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
