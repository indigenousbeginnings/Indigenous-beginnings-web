import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { Skeleton } from "@/components/ui/Skeleton";
import { getGalleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Workshop Photo Archive",
  description: "Photos from Indigenous Beginnings workshops, filterable by category and year.",
};

export const instant = false;

async function GalleryInner() {
  const items = await getGalleryItems();
  return <GalleryClient items={items} />;
}

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-moss">Archive</p>
      <h1 className="mt-2 font-display text-4xl text-cedar sm:text-5xl">
        Workshop Photo Archive
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Moments from weaving, plant medicine, traditional foods, and community gatherings since
        2021.
      </p>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="mb-4 aspect-[4/3] w-full break-inside-avoid" />
              ))}
            </div>
          }
        >
          <GalleryInner />
        </Suspense>
      </div>
    </div>
  );
}
