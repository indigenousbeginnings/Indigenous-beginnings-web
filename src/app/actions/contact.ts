"use server";

import { z } from "zod";
import { sendContactEmail } from "@/lib/email";
import type { ActionResult } from "@/lib/types";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share a bit more in your message."),
});

export async function submitContactForm(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = schema.safeParse({
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check the form.",
    };
  }

  return sendContactEmail({
    name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    message: parsed.data.message,
  });
}
