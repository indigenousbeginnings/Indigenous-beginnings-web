import { NextResponse } from "next/server";
import { z } from "zod";
import { sendContactEmail } from "@/lib/email";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().trim().optional(),
  message: z.string().trim().min(10, "Please share a bit more in your message."),
  phone: z.string().trim().optional(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: parsed.error.issues[0]?.message || "Please check the form.",
      },
      { status: 400 },
    );
  }

  const { name, email, subject, message, phone } = parsed.data;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createServiceClient();
      const { error } = await supabase.from("contact_submissions").insert({
        name,
        email: email.toLowerCase(),
        message: subject?.trim()
          ? `Subject: ${subject.trim()}\n\n${message}`
          : message,
      });
      if (error) {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 500 },
        );
      }
    } catch (e) {
      return NextResponse.json(
        {
          success: false,
          message:
            e instanceof Error ? e.message : "Could not save your message.",
        },
        { status: 500 },
      );
    }
  }

  const emailResult = await sendContactEmail({
    name,
    email,
    subject,
    message,
    phone,
  });

  if (!emailResult.success && isSupabaseConfigured()) {
    // Persistence succeeded; still report partial success if email is missing.
    return NextResponse.json(
      {
        success: true,
        message:
          "Your message was saved. Email delivery is not configured yet, but Stephanie will see it in the inbox once Resend is connected.",
      },
      { status: 200 },
    );
  }

  if (!emailResult.success) {
    return NextResponse.json(emailResult, { status: 503 });
  }

  return NextResponse.json(emailResult, { status: 200 });
}
