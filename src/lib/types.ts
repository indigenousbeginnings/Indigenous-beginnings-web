import type { WorkshopCategory } from "./constants";

export type RsvpStatus = "confirmed" | "waitlist" | "cancelled";

export interface Workshop {
  id: string;
  title: string;
  description: string;
  category: WorkshopCategory;
  location: string;
  /** ISO timestamp in Pacific Time context */
  event_date: string;
  ends_at: string | null;
  status_badge: string | null;
  /** null or 0 = Unlimited / Open Gathering */
  max_spots: number | null;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface WorkshopWithSpots extends Workshop {
  confirmed_guests: number;
  /** Large sentinel when unlimited; otherwise remaining capacity */
  spots_remaining: number;
}

export interface Rsvp {
  id: string;
  workshop_id: string;
  workshop_title?: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  guests_count: number;
  notes?: string | null;
  status: RsvpStatus;
  created_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: WorkshopCategory;
  year: number;
  image_path: string;
  image_url: string;
  created_at?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  full_name: string | null;
  source?: string | null;
  is_active: boolean;
  unsubscribe_token: string;
  created_at: string;
}

export type ActionResult =
  | { success: true; message: string; data?: Record<string, unknown> }
  | { success: false; message: string };
