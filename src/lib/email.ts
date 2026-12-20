import { Resend } from "resend";
import { CONTACT_EMAIL } from "./constants";
import { siteUrl } from "./utils";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export function fromAddress() {
  return process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
}

export function contactRecipient() {
  return (
    process.env.CONTACT_RECIPIENT_EMAIL ||
    process.env.CONTACT_TO_EMAIL ||
    CONTACT_EMAIL
  );
}

export async function sendAdminNotification(input: {
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const resend = getResend();
  const to = contactRecipient();
  if (!resend) {
    return {
      success: false as const,
      message: `Email is not configured yet. Please write directly to ${CONTACT_EMAIL}.`,
    };
  }

  const { error } = await resend.emails.send({
    from: fromAddress(),
    to,
    replyTo: input.replyTo,
    subject: input.subject,
    text: input.text,
  });

  if (error) {
    return { success: false as const, message: error.message };
  }
  return { success: true as const, message: "Notification sent." };
}

export async function sendContactEmail(input: {
  name: string;
  email: string;
  message: string;
  subject?: string;
  phone?: string;
}) {
  const result = await sendAdminNotification({
    subject: input.subject?.trim()
      ? `Website inquiry: ${input.subject.trim()}`
      : `Website inquiry from ${input.name}`,
    replyTo: input.email,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      input.phone ? `Phone: ${input.phone}` : null,
      input.subject ? `Subject: ${input.subject}` : null,
      "",
      input.message,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (!result.success) return result;
  return {
    success: true as const,
    message: "Thank you — your message has been sent to Stephanie.",
  };
}

export async function sendRsvpNotification(input: {
  workshopTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  guestsCount?: number;
  notes?: string;
}) {
  return sendAdminNotification({
    subject: `Workshop RSVP: ${input.workshopTitle}`,
    replyTo: input.email,
    text: [
      `New RSVP for ${input.workshopTitle}`,
      "",
      `Name: ${input.fullName}`,
      `Email: ${input.email}`,
      input.phone ? `Phone: ${input.phone}` : null,
      input.guestsCount != null ? `Guests: ${input.guestsCount}` : null,
      input.notes ? `Notes: ${input.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  });
}

export async function sendListservNotification(input: {
  email: string;
  source?: string;
}) {
  return sendAdminNotification({
    subject: "New workshop listserv subscriber",
    text: [
      `A new subscriber joined the workshop listserv.`,
      "",
      `Email: ${input.email}`,
      input.source ? `Source: ${input.source}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  });
}

export async function sendWorkshopListservEmail(input: {
  recipients: { email: string; unsubscribe_token: string }[];
  workshop: {
    id: string;
    title: string;
    description: string;
    location: string;
    event_date: string;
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
    const rsvp = `${base}/gatherings?highlight=${input.workshop.id}`;
    const { error } = await resend.emails.send({
      from: fromAddress(),
      to: recipient.email,
      subject: `Upcoming workshop: ${input.workshop.title}`,
      text: [
        `Indigenous Beginnings invites you to an upcoming workshop.`,
        "",
        input.workshop.title,
        `Category: ${input.workshop.category}`,
        `When: ${input.workshop.event_date}`,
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
