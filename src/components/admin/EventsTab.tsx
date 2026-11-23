"use client";

import { useActionState, useState, useTransition } from "react";
import {
  deleteWorkshop,
  notifyEmailList,
  saveWorkshop,
} from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";
import { Input, Select, TextArea } from "@/components/ui/Input";
import { WORKSHOP_CATEGORIES } from "@/lib/constants";
import type { ActionResult, Rsvp, WorkshopWithSpots } from "@/lib/types";
import { downloadCsv, formatWorkshopRange, isUnlimitedSpots, toCsv } from "@/lib/utils";

const initial: ActionResult | null = null;

type Props = {
  workshops: WorkshopWithSpots[];
  rsvpsByWorkshop: Record<string, Rsvp[]>;
};

export function EventsTab({ workshops, rsvpsByWorkshop }: Props) {
  const [editing, setEditing] = useState<WorkshopWithSpots | null>(null);
  const [unlimited, setUnlimited] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(
    workshops[0]?.id ?? null,
  );
  const [message, setMessage] = useState<string | null>(null);
  const [pendingNotify, startNotify] = useTransition();
  const [state, action, pending] = useActionState(saveWorkshop, initial);

  function openEditor(workshop: WorkshopWithSpots | null) {
    setFormKey((k) => k + 1);
    setEditing(workshop);
    setUnlimited(workshop ? isUnlimitedSpots(workshop.max_spots) : false);
  }

  const selected = workshops.find((w) => w.id === selectedId) || null;
  const roster = selected ? rsvpsByWorkshop[selected.id] || [] : [];
  const confirmed = roster.filter((r) => r.status === "confirmed");
  const waitlist = roster.filter((r) => r.status === "waitlist");

  function exportRoster(rows: Rsvp[], label: string) {
    if (!selected) return;
    const csv = toCsv(
      rows.map((r) => ({
        full_name: r.full_name,
        email: r.email,
        phone: r.phone,
        guests_count: r.guests_count,
        status: r.status,
        created_at: r.created_at,
      })),
    );
    downloadCsv(
      `${selected.title.replace(/\s+/g, "-").toLowerCase()}-${label}.csv`,
      csv,
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-charcoal">Events</h2>
        <Button
          type="button"
          onClick={() =>
            openEditor({
              id: "",
              title: "",
              description: "",
              category: "Community",
              location: "Tulalip, WA",
              event_date: "",
              ends_at: null,
              status_badge: null,
              max_spots: 12,
              is_published: true,
              confirmed_guests: 0,
              spots_remaining: 12,
            })
          }
        >
          New workshop
        </Button>
      </div>

      {editing ? (
        <form
          key={formKey}
          action={action}
          className="space-y-4 rounded-md border border-line bg-sand/40 p-4"
        >
          {editing.id ? <input type="hidden" name="id" value={editing.id} /> : null}
          <Input label="Title" name="title" required defaultValue={editing.title} />
          <TextArea
            label="Description"
            name="description"
            required
            defaultValue={editing.description}
          />
          <Select label="Category" name="category" required defaultValue={editing.category}>
            {WORKSHOP_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <Input
            label="Location"
            name="location"
            required
            defaultValue={editing.location}
          />
          <Input
            label="Event date"
            name="event_date"
            type="datetime-local"
            required
            defaultValue={
              editing.event_date
                ? editing.event_date.slice(0, 16)
                : undefined
            }
          />
          <Input
            label="Ends at (optional)"
            name="ends_at"
            type="datetime-local"
            defaultValue={editing.ends_at ? editing.ends_at.slice(0, 16) : undefined}
          />
          <Input
            label="Status badge (optional)"
            name="status_badge"
            defaultValue={editing.status_badge ?? ""}
            hint="e.g. Open Gathering — All Welcome"
          />
          <label className="flex items-center gap-3 text-base">
            <input
              type="checkbox"
              name="unlimited_spots"
              checked={unlimited}
              onChange={(e) => setUnlimited(e.target.checked)}
              className="h-5 w-5"
            />
            Unlimited / No spot limit
          </label>
          {!unlimited ? (
            <Input
              label="Max spots"
              name="max_spots"
              type="number"
              min={1}
              required
              defaultValue={editing.max_spots ?? 12}
            />
          ) : (
            <input type="hidden" name="max_spots" value="" />
          )}
          <label className="flex items-center gap-3 text-base">
            <input
              type="checkbox"
              name="is_published"
              defaultChecked={editing.is_published}
              className="h-5 w-5"
            />
            Published
          </label>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={pending}>
              {pending ? "Saving…" : "Save workshop"}
            </Button>
            <Button type="button" variant="ghost" onClick={() => openEditor(null)}>
              {state?.success ? "Close" : "Cancel"}
            </Button>
          </div>
          {state ? (
            <p className={state.success ? "text-moss" : "text-danger"} role="status">
              {state.message}
            </p>
          ) : null}
        </form>
      ) : null}

      <ul className="divide-y divide-line">
        {workshops.map((workshop) => (
          <li key={workshop.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:justify-between">
            <button
              type="button"
              className="text-left"
              onClick={() => setSelectedId(workshop.id)}
            >
              <p className="font-display text-xl text-charcoal">{workshop.title}</p>
              <p className="text-sm text-muted">
                {formatWorkshopRange(workshop.event_date, workshop.ends_at)} ·{" "}
                {workshop.status_badge ||
                  (isUnlimitedSpots(workshop.max_spots)
                    ? "Open Gathering"
                    : `${workshop.spots_remaining} spots left`)}
              </p>
            </button>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="ghost" onClick={() => openEditor(workshop)}>
                Edit
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={async () => {
                  if (!confirm(`Delete “${workshop.title}”?`)) return;
                  const result = await deleteWorkshop(workshop.id);
                  setMessage(result.message);
                }}
              >
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>

      {selected ? (
        <section className="space-y-4 rounded-md border border-line p-4" aria-label="RSVP roster">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="font-display text-xl text-charcoal">
              Roster · {selected.title}
            </h3>
            <Button
              type="button"
              variant="secondary"
              disabled={pendingNotify}
              onClick={() => {
                startNotify(async () => {
                  const result = await notifyEmailList(selected.id);
                  setMessage(result.message);
                });
              }}
            >
              {pendingNotify ? "Sending…" : "Notify Email List"}
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <h4 className="font-semibold text-moss">Confirmed ({confirmed.length})</h4>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => exportRoster(confirmed, "confirmed")}
                >
                  Export CSV
                </Button>
              </div>
              <RosterList rows={confirmed} />
            </div>
            {!isUnlimitedSpots(selected.max_spots) ? (
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-cedar">Waitlist ({waitlist.length})</h4>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => exportRoster(waitlist, "waitlist")}
                  >
                    Export CSV
                  </Button>
                </div>
                <RosterList rows={waitlist} />
              </div>
            ) : (
              <div>
                <h4 className="mb-2 font-semibold text-moss">Open Gathering</h4>
                <p className="text-sm text-muted">
                  No spot limit — RSVPs are confirmed for headcount and updates.
                </p>
              </div>
            )}
          </div>
        </section>
      ) : null}

      {message ? (
        <p className="text-base text-moss" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}

function RosterList({ rows }: { rows: Rsvp[] }) {
  if (rows.length === 0) {
    return <p className="text-sm text-muted">No RSVPs yet.</p>;
  }
  return (
    <ul className="space-y-2 text-base">
      {rows.map((r) => (
        <li key={r.id} className="border-t border-line pt-2">
          <p className="font-semibold">{r.full_name}</p>
          <p className="text-sm text-muted">
            {r.email} · {r.guests_count} guest{r.guests_count === 1 ? "" : "s"}
          </p>
        </li>
      ))}
    </ul>
  );
}
