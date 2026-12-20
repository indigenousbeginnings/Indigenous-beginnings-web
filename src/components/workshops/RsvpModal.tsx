"use client";

import { useState, type FormEvent } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import type { WorkshopWithSpots } from "@/lib/types";
import {
  formatWorkshopRange,
  isUnlimitedSpots,
  openGatheringBadge,
} from "@/lib/utils";
import { buildGoogleCalendarUrl, downloadIcsFile } from "@/lib/calendar";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

type Props = {
  workshop: WorkshopWithSpots | null;
  open: boolean;
  onClose: () => void;
};

export function RsvpModal({ workshop, open, onClose }: Props) {
  const [state, setState] = useState<FormState>({ status: "idle" });

  if (!workshop) return null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!workshop) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState({ status: "loading" });

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workshop_id: workshop.id,
          workshop_title: workshop.title,
          full_name: formData.get("full_name"),
          email: formData.get("email"),
          phone: formData.get("phone") || undefined,
          notes: formData.get("notes") || undefined,
          guests_count: Number(formData.get("guests_count") || 1),
        }),
      });
      const data = (await res.json()) as { success: boolean; message: string };
      if (!res.ok || !data.success) {
        setState({
          status: "error",
          message: data.message || "RSVP failed. Please try again.",
        });
        return;
      }
      if (formData.get("join_mailing_list") === "on") {
        await fetch("/api/listserv", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.get("email"),
            full_name: formData.get("full_name"),
            source: "rsvp-opt-in",
          }),
        });
      }
      setState({ status: "success", message: data.message });
    } catch {
      setState({
        status: "error",
        message: "Network error. Please try again.",
      });
    }
  }

  function handleClose() {
    setState({ status: "idle" });
    onClose();
  }

  const badge = openGatheringBadge(workshop);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={state.status === "success" ? "RSVP received" : `RSVP · ${workshop.title}`}
    >
      <p className="mb-4 text-base text-muted">
        {formatWorkshopRange(workshop.event_date, workshop.ends_at)} · {workshop.location}
      </p>
      {badge ? (
        <p className="mb-4 inline-flex items-center rounded-md border border-moss/30 bg-moss/10 px-3 py-1 text-sm font-semibold text-moss">
          {badge}
        </p>
      ) : null}

      {state.status === "success" ? (
        <div className="space-y-4">
          <p className="text-lg text-moss" role="status">
            {state.message}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => downloadIcsFile(workshop)}
            >
              Download .ics
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() =>
                window.open(buildGoogleCalendarUrl(workshop), "_blank", "noopener,noreferrer")
              }
            >
              Google Calendar
            </Button>
            <Button type="button" onClick={handleClose} variant="ghost">
              Close
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-4">
          <Input label="Full name" name="full_name" required autoComplete="name" />
          <Input
            label="Email"
            name="email"
            type="email"
            required
            autoComplete="email"
          />
          <Input
            label="Phone (optional)"
            name="phone"
            type="tel"
            autoComplete="tel"
          />
          <Select
            label="Guest count"
            name="guests_count"
            required
            defaultValue="1"
            hint={
              isUnlimitedSpots(workshop.max_spots)
                ? "Open Gathering — All Welcome. RSVP helps us plan headcount and send updates."
                : workshop.spots_remaining > 0
                  ? `${workshop.spots_remaining} spot${workshop.spots_remaining === 1 ? "" : "s"} remaining`
                  : "This workshop is currently full — new RSVPs join the waitlist."
            }
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
          <TextAreaNotes />
          <div className="flex items-start gap-3">
            <input
              id="rsvp_mailing_list"
              name="join_mailing_list"
              type="checkbox"
              className="mt-1.5 h-5 w-5 rounded border-line text-cedar"
            />
            <label htmlFor="rsvp_mailing_list" className="text-base text-charcoal">
              Join our mailing list (optional)
            </label>
          </div>
          {state.status === "error" ? (
            <p className="text-danger" role="alert">
              {state.message}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={state.status === "loading"}>
              {state.status === "loading" ? "Submitting…" : "Submit RSVP"}
            </Button>
            <Button type="button" variant="ghost" onClick={handleClose}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function TextAreaNotes() {
  return (
    <label className="block space-y-1.5">
      <span className="text-base font-semibold text-charcoal">Notes (optional)</span>
      <textarea
        name="notes"
        rows={3}
        className="w-full rounded-md border border-line bg-parchment px-3 py-2 text-base text-charcoal outline-none focus:border-cedar"
        placeholder="Accessibility needs, questions, or anything we should know"
      />
    </label>
  );
}
