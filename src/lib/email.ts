import { Resend } from "resend";
import { siteUrl } from "./utils";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export function fromAddress() {
  return (
    process.env.RESEND_FROM_EMAIL ||
    "Indigenous Beginnings <onboarding@resend.dev>"
  );
}

export async function sendContactEmail(input: {
  name: string;
  email: string;
  message: string;
  phone?: string;
}) {
  const resend = getResend();
  const to = process.env.CONTACT_TO_EMAIL || "indigenousbeginnings@hotmail.com";
  if (!resend) {
    return {
      success: false as const,
      message:
        "Email is not configured yet. Please write directly to indigenousbeginnings@hotmail.com.",
    };
  }

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to,
    replyTo: input.email,
    subject: `Website inquiry from ${input.name}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      input.phone ? `Phone: ${input.phone}` : null,
      "",
      input.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    return { success: false as const, message: error.message };
  }
  return {
    success: true as const,
    message: "Thank you — your message has been sent to Stephanie.",
  };
}

export async function sendWorkshopListservEmail(input: {
  recipients: { email: string; unsubscribe_token: string }[];
  workshop: {
    id: string;
    title: string;
    description: string;
    location: string;
    starts_at: string;
    category: string;
  };
}) {
  const resend = getResend();
  if (!resend) {
    return {
      success: false as const,
      message: "RESEND_API_KEY is not configured.",
    };
  }

  const base = siteUrl();
  let sent = 0;
  const errors: string[] = [];

  for (const recipient of input.recipients) {
    const unsub = `${base}/unsubscribe?token=${recipient.unsubscribe_token}`;
    const rsvp = `${base}/workshops?highlight=${input.workshop.id}`;
    const { error } = await resend.emails.send({
      from: fromAddress(),
      to: recipient.email,
      subject: `Upcoming workshop: ${input.workshop.title}`,
      text: [
        `Indigenous Beginnings invites you to an upcoming workshop.`,
        "",
        input.workshop.title,
        `Category: ${input.workshop.category}`,
        `When: ${input.workshop.starts_at}`,
        `Where: ${input.workshop.location}`,
        "",
        input.workshop.description,
        "",
        `RSVP: ${rsvp}`,
        "",
        `To unsubscribe from workshop emails: ${unsub}`,
      ].join("\n"),
    });
    if (error) errors.push(`${recipient.email}: ${error.message}`);
    else sent += 1;
  }

  if (errors.length && sent === 0) {
    return { success: false as const, message: errors.join("; ") };
  }

  return {
    success: true as const,
    message: `Notified ${sent} subscriber${sent === 1 ? "" : "s"}.${
      errors.length ? ` ${errors.length} failed.` : ""
    }`,
  };
}
