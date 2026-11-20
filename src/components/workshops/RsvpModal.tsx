"use client";

import { useActionState, useEffect } from "react";
import { submitRsvp } from "@/app/actions/rsvp";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import type { ActionResult, WorkshopWithSpots } from "@/lib/types";
import { formatWorkshopRange, isUnlimitedSpots } from "@/lib/utils";

const initial: ActionResult | null = null;

type Props = {
  workshop: WorkshopWithSpots | null;
  open: boolean;
  onClose: () => void;
};

export function RsvpModal({ workshop, open, onClose }: Props) {
  const [state, action, pending] = useActionState(submitRsvp, initial);

  useEffect(() => {
    if (state?.success) {
      // keep modal open to show confirmation
    }
  }, [state]);

  if (!workshop) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={state?.success ? "RSVP received" : `RSVP · ${workshop.title}`}
    >
      <p className="mb-4 text-base text-muted">
        {formatWorkshopRange(workshop.starts_at, workshop.ends_at)} · {workshop.location}
      </p>

      {state?.success ? (
        <div className="space-y-4">
          <p className="text-lg text-moss" role="status">
            {state.message}
          </p>
          <Button type="button" onClick={onClose} variant="secondary">
            Close
          </Button>
        </div>
      ) : (
        <form action={action} className="space-y-4">
          <input type="hidden" name="workshop_id" value={workshop.id} />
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
          {state && !state.success ? (
            <p className="text-danger" role="alert">
              {state.message}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={pending}>
              {pending ? "Submitting…" : "Submit RSVP"}
            </Button>
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
