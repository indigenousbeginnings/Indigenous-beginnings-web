import { NextResponse } from "next/server";
import { z } from "zod";
import { sendListservNotification } from "@/lib/email";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/utils";

const schema = z.object({
  email: z.string().email("Please enter a valid email."),
  full_name: z.string().trim().optional(),
  source: z.string().trim().optional(),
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
        message: parsed.error.issues[0]?.message || "Invalid signup details.",
      },
      { status: 400 },
    );
  }

  const email = parsed.data.email.toLowerCase();
  const source = parsed.data.source || "website";

  if (!isSupabaseConfigured()) {
    await sendListservNotification({ email, source: `${source}-demo` });
    return NextResponse.json(
      {
        success: true,
        message:
          "Thanks for joining! (Demo mode — connect Supabase to store subscribers.)",
      },
      { status: 200 },
    );
  }

  try {
    const supabase = createServiceClient();
    const { error } = await supabase.from("listserv_subscribers").upsert(
      {
        email,
        full_name: parsed.data.full_name || null,
        source,
        is_active: true,
      },
      { onConflict: "email", ignoreDuplicates: false },
    );

    if (error) {
      // Treat unique conflicts / duplicate upserts as success
      if (
        error.code === "23505" ||
        /duplicate|unique/i.test(error.message)
      ) {
        return NextResponse.json(
          {
            success: true,
            message: "You’re already on the workshop listserv. Welcome back!",
          },
          { status: 200 },
        );
      }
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
          e instanceof Error ? e.message : "Could not subscribe right now.",
      },
      { status: 500 },
    );
  }

  await sendListservNotification({ email, source });

  return NextResponse.json(
    {
      success: true,
      message: "You’re on the workshop listserv. We’ll be in touch.",
    },
    { status: 200 },
  );
}
