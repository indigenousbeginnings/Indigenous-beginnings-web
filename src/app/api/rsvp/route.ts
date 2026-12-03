import { NextResponse } from "next/server";
import { z } from "zod";
import { sendRsvpNotification } from "@/lib/email";
import { createServiceClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, isUnlimitedSpots } from "@/lib/utils";
import { getWorkshopById } from "@/lib/workshops";

const schema = z.object({
  workshop_id: z.string().min(1).optional(),
  workshop_title: z.string().trim().min(1).optional(),
  full_name: z.string().trim().min(2, "Please enter your full name."),
  name: z.string().trim().min(2).optional(),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().trim().optional(),
  notes: z.string().trim().optional(),
  guests_count: z.coerce.number().int().min(1).max(4).optional(),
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

  const fullName = parsed.data.full_name || parsed.data.name || "";
  const guestsCount = parsed.data.guests_count ?? 1;
  const workshopId = parsed.data.workshop_id;
  let workshopTitle = parsed.data.workshop_title;
  const workshop = workshopId ? await getWorkshopById(workshopId) : null;

  if (!workshop && !workshopTitle) {
    return NextResponse.json(
      {
        success: false,
        message: "Please include a workshop ID or title.",
      },
      { status: 400 },
    );
  }

  if (workshop) {
    workshopTitle = workshop.title;
  }

  const unlimited = workshop ? isUnlimitedSpots(workshop.max_spots) : true;
  let status: "confirmed" | "waitlist" = "confirmed";
  if (workshop && !unlimited) {
    status =
      workshop.spots_remaining >= guestsCount ? "confirmed" : "waitlist";
  }

  if (!isSupabaseConfigured() || (workshopId && workshopId.startsWith("demo-"))) {
    await sendRsvpNotification({
      workshopTitle: workshopTitle!,
      fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      guestsCount,
      notes: parsed.data.notes,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          status === "confirmed"
            ? `You’re confirmed for ${workshopTitle} (${guestsCount} guest${guestsCount > 1 ? "s" : ""}). We’ll email details soon.${workshopId?.startsWith("demo-") ? " (Demo mode)" : ""}`
            : `This workshop is full — you’ve been added to the waitlist for ${workshopTitle}. (Demo mode)`,
        data: { status },
      },
      { status: 200 },
    );
  }

  try {
    const supabase = createServiceClient();

    let finalStatus: "confirmed" | "waitlist" = status;
    if (workshop && !unlimited && workshopId) {
      const { data: confirmed } = await supabase
        .from("workshop_rsvps")
        .select("guests_count")
        .eq("workshop_id", workshopId)
        .eq("status", "confirmed");

      const taken = (confirmed || []).reduce(
        (sum, row) => sum + (row.guests_count as number),
        0,
      );
      const remaining = Math.max(0, (workshop.max_spots ?? 0) - taken);
      finalStatus = remaining >= guestsCount ? "confirmed" : "waitlist";
    }

    const { error } = await supabase.from("workshop_rsvps").insert({
      workshop_id: workshopId && !workshopId.startsWith("demo-") ? workshopId : null,
      workshop_title: workshopTitle,
      full_name: fullName,
      email: parsed.data.email.toLowerCase(),
      phone: parsed.data.phone || null,
      guests_count: guestsCount,
      notes: parsed.data.notes || null,
      status: finalStatus,
    });

    if (error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 },
      );
    }

    await sendRsvpNotification({
      workshopTitle: workshopTitle!,
      fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      guestsCount,
      notes: parsed.data.notes,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          finalStatus === "confirmed"
            ? `You’re confirmed for ${workshopTitle}. See you there!`
            : `This workshop is full — you’ve been added to the waitlist for ${workshopTitle}.`,
        data: { status: finalStatus },
      },
      { status: 200 },
    );
  } catch (e) {
    return NextResponse.json(
      {
        success: false,
        message: e instanceof Error ? e.message : "RSVP failed. Please try again.",
      },
      { status: 500 },
    );
  }
}
