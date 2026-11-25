import { connection } from "next/server";
import { STATIC_GALLERY } from "./demo-data";
import { galleryImageSrc } from "./gallery-url";
import { tryCreateClient } from "./supabase/server";
import { isSupabaseConfigured } from "./utils";
import type { GalleryItem } from "./types";
import type { WorkshopCategory } from "./constants";

function galleryItemKey(url: string) {
  return galleryImageSrc(url).trim();
}

/** Admin uploads first, then static photos. Duplicate image URLs are skipped. */
export function mergeGalleryItems(
  remote: GalleryItem[],
  local: GalleryItem[] = STATIC_GALLERY,
): GalleryItem[] {
  const seen = new Set<string>();
  const merged: GalleryItem[] = [];

  for (const item of [...remote, ...local]) {
    const key = galleryItemKey(item.image_url || "");
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }

  return merged;
}

export async function getGalleryItems(filters?: {
  category?: WorkshopCategory | "All";
  year?: number | "All";
}): Promise<GalleryItem[]> {
  await connection();

  let items: GalleryItem[] = STATIC_GALLERY;

  if (isSupabaseConfigured()) {
    const supabase = await tryCreateClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("gallery_items")
        .select("*")
        .order("year", { ascending: false })
        .order("created_at", { ascending: false });
      if (!error && data) {
        items = mergeGalleryItems(data as GalleryItem[], STATIC_GALLERY);
      }
    }
  }

  return items.filter((item) => {
    if (filters?.category && filters.category !== "All" && item.category !== filters.category) {
      return false;
    }
    if (filters?.year && filters.year !== "All" && item.year !== filters.year) {
      return false;
    }
    return true;
  });
}
