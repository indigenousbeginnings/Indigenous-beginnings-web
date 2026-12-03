import type { Workshop } from "./types";

const PACIFIC = "America/Los_Angeles";

/** Format a Date as UTC for ICS (YYYYMMDDTHHMMSSZ). */
function toIcsUtc(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`
  );
}

/** Google Calendar dates need local wall-clock without separators: YYYYMMDDTHHMMSS */
function toGoogleLocal(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: PACIFIC,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value || "00";

  const hour = get("hour") === "24" ? "00" : get("hour");
  return `${get("year")}${get("month")}${get("day")}T${hour}${get("minute")}${get("second")}`;
}

function escapeIcs(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function workshopWindow(workshop: Pick<Workshop, "event_date" | "ends_at">) {
  const start = new Date(workshop.event_date);
  const end = workshop.ends_at
    ? new Date(workshop.ends_at)
    : new Date(start.getTime() + 2 * 60 * 60 * 1000);
  return { start, end };
}

export function buildGoogleCalendarUrl(
  workshop: Pick<
    Workshop,
    "title" | "description" | "location" | "event_date" | "ends_at"
  >,
) {
  const { start, end } = workshopWindow(workshop);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: workshop.title,
    details: workshop.description,
    location: workshop.location,
    dates: `${toGoogleLocal(start)}/${toGoogleLocal(end)}`,
    ctz: PACIFIC,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(
  workshop: Pick<
    Workshop,
    "id" | "title" | "description" | "location" | "event_date" | "ends_at"
  >,
) {
  const { start, end } = workshopWindow(workshop);
  const stamp = toIcsUtc(new Date());
  const uid = `${workshop.id}@indigenousbeginningswa`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Indigenous Beginnings//Workshops//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${escapeIcs(workshop.title)}`,
    `DESCRIPTION:${escapeIcs(workshop.description)}`,
    `LOCATION:${escapeIcs(workshop.location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function downloadIcsFile(
  workshop: Pick<
    Workshop,
    "id" | "title" | "description" | "location" | "event_date" | "ends_at"
  >,
) {
  const ics = buildIcsContent(workshop);
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${workshop.title.replace(/\s+/g, "-").toLowerCase()}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
