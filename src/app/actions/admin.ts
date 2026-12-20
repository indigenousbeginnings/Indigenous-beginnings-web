"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { WORKSHOP_CATEGORIES } from "@/lib/constants";
import { sendWorkshopListservEmail } from "@/lib/email";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";
import type { ActionResult } from "@/lib/types";

async function requireAdmin() {
  if (!isSupabaseConfigured()) {
    return { ok: false as const, message: "Supabase is not configured." };
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false as const, message: "You must be signed in." };
  }
  return { ok: true as const, user };
}

const workshopSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3),
  description: z.string().trim().min(10),
  category: z.enum(WORKSHOP_CATEGORIES),
  location: z.string().trim().min(2),
  event_date: z.string().min(1),
  ends_at: z.string().optional(),
  status_badge: z.string().trim().optional(),
  unlimited_spots: z.coerce.boolean().optional(),
  max_spots: z.coerce.number().int().min(1).max(200).optional(),
  is_published: z.coerce.boolean().optional(),
});

export async function saveWorkshop(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return { success: false, message: auth.message };

  const unlimited =
    formData.get("unlimited_spots") === "on" ||
    formData.get("unlimited_spots") === "true";

  const parsed = workshopSchema.safeParse({
    id: formData.get("id") || undefined,
    title: formData.get("title"),
    description: formData.get("description"),
    category: formData.get("category"),
    location: formData.get("location"),
    event_date: formData.get("event_date"),
    ends_at: formData.get("ends_at") || undefined,
    status_badge: formData.get("status_badge") || undefined,
    unlimited_spots: unlimited,
    max_spots: unlimited ? undefined : formData.get("max_spots"),
    is_published: formData.get("is_published") === "on" || formData.get("is_published") === "true",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid workshop details.",
    };
  }

  if (!parsed.data.unlimited_spots && parsed.data.max_spots == null) {
    return { success: false, message: "Max spots is required unless unlimited." };
  }

  const supabase = createServiceClient();
  const payload = {
    title: parsed.data.title,
    description: parsed.data.description,
    category: parsed.data.category,
    location: parsed.data.location,
    event_date: new Date(parsed.data.event_date).toISOString(),
    ends_at: parsed.data.ends_at
      ? new Date(parsed.data.ends_at).toISOString()
      : null,
    status_badge: parsed.data.status_badge || null,
    max_spots: parsed.data.unlimited_spots ? null : parsed.data.max_spots!,
    is_published: parsed.data.is_published ?? true,
  };

  if (parsed.data.id) {
    const { error } = await supabase
      .from("workshops")
      .update(payload)
      .eq("id", parsed.data.id);
    if (error) return { success: false, message: error.message };
  } else {
    const { error } = await supabase.from("workshops").insert(payload);
    if (error) return { success: false, message: error.message };
  }

  revalidatePath("/workshops");
  revalidatePath("/gatherings");
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true, message: "Workshop saved." };
}

export async function deleteWorkshop(id: string): Promise<ActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return { success: false, message: auth.message };
  if (!id) return { success: false, message: "Missing workshop id." };

  const supabase = createServiceClient();
  const { error } = await supabase.from("workshops").delete().eq("id", id);
  if (error) return { success: false, message: error.message };

  revalidatePath("/workshops");
  revalidatePath("/gatherings");
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true, message: "Workshop deleted." };
}

export async function notifyEmailList(workshopId: string): Promise<ActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return { success: false, message: auth.message };

  const supabase = createServiceClient();
  const { data: workshop, error: wErr } = await supabase
    .from("workshops")
    .select("id, title, description, location, event_date, category")
    .eq("id", workshopId)
    .single();

  if (wErr || !workshop) {
    return { success: false, message: wErr?.message || "Workshop not found." };
  }

  const { data: subscribers, error: sErr } = await supabase
    .from("listserv_subscribers")
    .select("email, unsubscribe_token")
    .eq("is_active", true);

  if (sErr) return { success: false, message: sErr.message };
  if (!subscribers?.length) {
    return { success: false, message: "No active subscribers to notify." };
  }

  return sendWorkshopListservEmail({
    recipients: subscribers,
    workshop,
  });
}

export async function adminLogin(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      success: false,
      message: "Supabase Auth is not configured in this environment.",
    };
  }

  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  if (!email || !password) {
    return { success: false, message: "Email and password are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { success: false, message: error.message };

  return { success: true, message: "Signed in." };
}

export async function adminLogout(): Promise<ActionResult> {
  if (!isSupabaseConfigured()) {
    return { success: true, message: "Signed out." };
  }
  const supabase = await createClient();
  await supabase.auth.signOut();
  return { success: true, message: "Signed out." };
}

const gallerySchema = z.object({
  title: z.string().trim().min(2),
  caption: z.string().trim().optional(),
  category: z.enum(WORKSHOP_CATEGORIES),
  year: z.coerce.number().int().min(2021).max(2100),
  image_path: z.string().min(1),
  image_url: z.string().url(),
});

export async function insertGalleryItem(input: {
  title: string;
  caption?: string;
  category: string;
  year: number;
  image_path: string;
  image_url: string;
}): Promise<ActionResult> {
  const auth = await requireAdmin();
  if (!auth.ok) return { success: false, message: auth.message };

  const parsed = gallerySchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid photo metadata.",
    };
  }

  const supabase = createServiceClient();
  const { error } = await supabase.from("gallery_items").insert(parsed.data);
  if (error) return { success: false, message: error.message };

  revalidatePath("/gallery");
  revalidatePath("/our-work");
  revalidatePath("/stories");
  revalidatePath("/");
  revalidatePath("/admin");
  return { success: true, message: "Photo added to gallery." };
}
