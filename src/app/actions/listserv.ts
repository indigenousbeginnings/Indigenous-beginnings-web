"use server";

import { z } from "zod";
import { sendListservNotification } from "@/lib/email";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";
import type { ActionResult } from "@/lib/types";

const schema = z.object({
  email: z.string().email("Please enter a valid email."),
  full_name: z.string().trim().optional(),
});

/** Prefer `/api/listserv` from the client; kept for compatibility. */
export async function subscribeToListserv(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = schema.safeParse({
    email: formData.get("email"),
    full_name: formData.get("full_name") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid signup details.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      message:
        "Thanks for joining! (Demo mode — connect Supabase to store subscribers.)",
    };
  }

  try {
    const supabase = createServiceClient();
    const { error } = await supabase.from("listserv_subscribers").upsert(
      {
        email: parsed.data.email.toLowerCase(),
        full_name: parsed.data.full_name || null,
        source: "website",
        is_active: true,
      },
      { onConflict: "email" },
    );

    if (error) {
      if (error.code === "23505" || /duplicate|unique/i.test(error.message)) {
        return {
          success: true,
          message: "You’re already on the workshop listserv. Welcome back!",
        };
      }
      return { success: false, message: error.message };
    }

    await sendListservNotification({
      email: parsed.data.email.toLowerCase(),
      source: "website",
    });

    return {
      success: true,
      message: "You’re on the workshop listserv. We’ll be in touch.",
    };
  } catch (e) {
    return {
      success: false,
      message: e instanceof Error ? e.message : "Could not subscribe right now.",
    };
  }
}

export async function unsubscribeByToken(token: string): Promise<ActionResult> {
  if (!token) {
    return { success: false, message: "Missing unsubscribe token." };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      message: "You have been unsubscribed. (Demo mode)",
    };
  }

  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("listserv_subscribers")
      .update({ is_active: false })
      .eq("unsubscribe_token", token)
      .select("id")
      .maybeSingle();

    if (error) return { success: false, message: error.message };
    if (!data) {
      return {
        success: false,
        message: "We couldn’t find that subscription link.",
      };
    }
    return {
      success: true,
      message: "You’ve been unsubscribed from the workshop listserv.",
    };
  } catch (e) {
    return {
      success: false,
      message: e instanceof Error ? e.message : "Unsubscribe failed.",
    };
  }
}
