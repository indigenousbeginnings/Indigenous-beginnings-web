import { connection } from "next/server";
import { DEMO_GALLERY } from "./demo-data";
import { tryCreateClient } from "./supabase/server";
import { isSupabaseConfigured } from "./utils";
import type { GalleryItem } from "./types";
import type { WorkshopCategory } from "./constants";

export async function getGalleryItems(filters?: {
  category?: WorkshopCategory | "All";
  year?: number | "All";
}): Promise<GalleryItem[]> {
  await connection();

  let items: GalleryItem[] = DEMO_GALLERY;

  if (isSupabaseConfigured()) {
    const supabase = await tryCreateClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("gallery_items")
        .select("*")
        .order("year", { ascending: false })
        .order("created_at", { ascending: false });
      if (!error && data && data.length > 0) {
        items = data as GalleryItem[];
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
