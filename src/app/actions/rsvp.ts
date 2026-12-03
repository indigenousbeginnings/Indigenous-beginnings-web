"use server";

import { z } from "zod";
import { sendRsvpNotification } from "@/lib/email";
import { createServiceClient } from "@/lib/supabase/server";
import { getWorkshopById } from "@/lib/workshops";
import { isSupabaseConfigured, isUnlimitedSpots } from "@/lib/utils";
import type { ActionResult } from "@/lib/types";

const schema = z.object({
  workshop_id: z.string().min(1),
  full_name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().trim().optional(),
  notes: z.string().trim().optional(),
  guests_count: z.coerce.number().int().min(1).max(4),
});

/** Prefer `/api/rsvp` from the client; kept for compatibility. */
export async function submitRsvp(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = schema.safeParse({
    workshop_id: formData.get("workshop_id"),
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    notes: formData.get("notes") || undefined,
    guests_count: formData.get("guests_count"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check the form.",
    };
  }

  const workshop = await getWorkshopById(parsed.data.workshop_id);
  if (!workshop) {
    return { success: false, message: "That workshop could not be found." };
  }

  const unlimited = isUnlimitedSpots(workshop.max_spots);
  const status =
    unlimited || workshop.spots_remaining >= parsed.data.guests_count
      ? "confirmed"
      : "waitlist";

  if (!isSupabaseConfigured() || parsed.data.workshop_id.startsWith("demo-")) {
    await sendRsvpNotification({
      workshopTitle: workshop.title,
      fullName: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      guestsCount: parsed.data.guests_count,
      notes: parsed.data.notes,
    });
    return {
      success: true,
      message:
        status === "confirmed"
          ? `You’re confirmed for ${workshop.title} (${parsed.data.guests_count} guest${parsed.data.guests_count > 1 ? "s" : ""}). We’ll email details soon. (Demo mode)`
          : `This workshop is full — you’ve been added to the waitlist for ${workshop.title}. (Demo mode)`,
      data: { status },
    };
  }

  try {
    const supabase = createServiceClient();

    let finalStatus: "confirmed" | "waitlist" = "confirmed";
    if (!unlimited) {
      const { data: confirmed } = await supabase
        .from("workshop_rsvps")
        .select("guests_count")
        .eq("workshop_id", workshop.id)
        .eq("status", "confirmed");

      const taken = (confirmed || []).reduce(
        (sum, row) => sum + (row.guests_count as number),
        0,
      );
      const remaining = Math.max(0, (workshop.max_spots ?? 0) - taken);
      finalStatus =
        remaining >= parsed.data.guests_count ? "confirmed" : "waitlist";
    }

    const { error } = await supabase.from("workshop_rsvps").insert({
      workshop_id: workshop.id,
      workshop_title: workshop.title,
      full_name: parsed.data.full_name,
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone || null,
      guests_count: parsed.data.guests_count,
      notes: parsed.data.notes || null,
      status: finalStatus,
    });

    if (error) {
      return { success: false, message: error.message };
    }

    await sendRsvpNotification({
      workshopTitle: workshop.title,
      fullName: parsed.data.full_name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      guestsCount: parsed.data.guests_count,
      notes: parsed.data.notes,
    });

    return {
      success: true,
      message:
        finalStatus === "confirmed"
          ? `You’re confirmed for ${workshop.title}. See you there!`
          : `This workshop is full — you’ve been added to the waitlist for ${workshop.title}.`,
      data: { status: finalStatus },
    };
  } catch (e) {
    return {
      success: false,
      message: e instanceof Error ? e.message : "RSVP failed. Please try again.",
    };
  }
}
