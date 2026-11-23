"use server";

import { z } from "zod";
import { sendContactEmail } from "@/lib/email";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";
import type { ActionResult } from "@/lib/types";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share a bit more in your message."),
});

/** Prefer `/api/contact` from the client; kept for compatibility. */
export async function submitContactForm(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = schema.safeParse({
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    subject: formData.get("subject") || undefined,
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check the form.",
    };
  }

  if (isSupabaseConfigured()) {
    try {
      const supabase = createServiceClient();
      await supabase.from("contact_submissions").insert({
        name: parsed.data.full_name,
        email: parsed.data.email.toLowerCase(),
        message: parsed.data.subject?.trim()
          ? `Subject: ${parsed.data.subject.trim()}\n\n${parsed.data.message}`
          : parsed.data.message,
      });
    } catch {
      // Fall through to email even if persistence fails in this legacy path
    }
  }

  return sendContactEmail({
    name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    subject: parsed.data.subject,
    message: parsed.data.message,
  });
}
