import { formatInTimeZone } from "date-fns-tz";
import { parseISO } from "date-fns";

const PACIFIC = "America/Los_Angeles";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatWorkshopDate(iso: string) {
  try {
    return formatInTimeZone(parseISO(iso), PACIFIC, "EEEE, MMMM d, yyyy");
  } catch {
    return iso;
  }
}

export function formatWorkshopTime(iso: string) {
  try {
    return formatInTimeZone(parseISO(iso), PACIFIC, "h:mm a");
  } catch {
    return "";
  }
}

export function formatWorkshopRange(eventDate: string, endsAt: string | null) {
  const date = formatWorkshopDate(eventDate);
  const start = formatWorkshopTime(eventDate);
  if (!endsAt) return `${date} · ${start}`;
  return `${date} · ${start} – ${formatWorkshopTime(endsAt)}`;
}

export function toCsv(rows: Record<string, string | number | null | undefined>[]) {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const escape = (value: string | number | null | undefined) => {
    const raw = value == null ? "" : String(value);
    if (/[",\n]/.test(raw)) return `"${raw.replace(/"/g, '""')}"`;
    return raw;
  };
  return [
    headers.join(","),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(",")),
  ].join("\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

/** null or 0 means Unlimited / Open Gathering */
export function isUnlimitedSpots(maxSpots: number | null | undefined) {
  return maxSpots == null || maxSpots === 0;
}

export function siteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000"
  );
}

export function openGatheringBadge(workshop: {
  status_badge?: string | null;
  max_spots?: number | null;
}) {
  if (workshop.status_badge?.trim()) return workshop.status_badge.trim();
  if (isUnlimitedSpots(workshop.max_spots)) return "Open Gathering — All Welcome";
  return null;
}
