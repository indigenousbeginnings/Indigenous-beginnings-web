"use client";

import { useMemo, useState } from "react";
import {
  GALLERY_YEARS,
  WORKSHOP_CATEGORIES,
  type WorkshopCategory,
} from "@/lib/constants";
import type { GalleryItem } from "@/lib/types";
import { galleryImageSrc } from "@/lib/gallery-url";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/ui/Modal";

function galleryAlt(item: GalleryItem) {
  const caption = item.caption?.trim();
  return caption || item.title;
}

type CategoryFilter = "All" | WorkshopCategory;
type YearFilter = "All" | number;

type Props = {
  items: GalleryItem[];
};

export function GalleryClient({ items }: Props) {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [year, setYear] = useState<YearFilter>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (year !== "All" && item.year !== year) return false;
      return true;
    });
  }, [items, category, year]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {(["All", ...WORKSHOP_CATEGORIES] as CategoryFilter[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "tap-target rounded-md border px-4 text-base font-semibold",
                category === c
                  ? "border-cedar bg-cedar text-parchment"
                  : "border-line bg-parchment text-charcoal hover:border-cedar",
              )}
              aria-pressed={category === c}
            >
              {c}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Filter by year" className="flex flex-wrap gap-2">
          {(["All", ...GALLERY_YEARS] as YearFilter[]).map((y) => (
            <button
              key={String(y)}
              type="button"
              onClick={() => setYear(y)}
              className={cn(
                "tap-target rounded-md border px-4 text-base font-semibold",
                year === y
                  ? "border-moss bg-moss text-parchment"
                  : "border-line bg-parchment text-charcoal hover:border-moss",
              )}
              aria-pressed={year === y}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-8 text-muted">No photos match these filters yet.</p>
      ) : (
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {filtered.map((item) => (
            <li key={item.id} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group w-full overflow-hidden rounded-md border border-line bg-sand text-left transition hover:border-cedar"
              >
                <div className="relative aspect-[4/3] w-full bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={galleryImageSrc(item.image_url)}
                    alt={galleryAlt(item)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="space-y-1 p-3">
                  <p className="font-display text-lg text-charcoal">{item.title}</p>
                  <p className="text-sm text-muted">
                    {item.year} · {item.category}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.title || "Photo"}
        className="sm:max-w-3xl"
      >
        {active ? (
          <div className="space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-sand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={galleryImageSrc(active.image_url)}
                alt={galleryAlt(active)}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="text-sm font-semibold uppercase tracking-wide text-moss">
              {active.year} · {active.category}
            </p>
            <p className="text-base text-charcoal">{active.caption}</p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
