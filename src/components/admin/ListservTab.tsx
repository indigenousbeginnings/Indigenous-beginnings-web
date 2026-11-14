"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { Subscriber } from "@/lib/types";
import { downloadCsv, toCsv } from "@/lib/utils";

type Props = {
  subscribers: Subscriber[];
};

export function ListservTab({ subscribers }: Props) {
  const [query, setQuery] = useState("");
  const active = subscribers.filter((s) => s.is_active);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return active;
    return active.filter(
      (s) =>
        s.email.toLowerCase().includes(q) ||
        (s.full_name || "").toLowerCase().includes(q),
    );
  }, [active, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl text-charcoal">Listserv</h2>
          <p className="mt-2 text-lg text-moss">
            {active.length} active subscriber{active.length === 1 ? "" : "s"}
          </p>
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            const csv = toCsv(
              active.map((s) => ({
                email: s.email,
                full_name: s.full_name,
                created_at: s.created_at,
              })),
            );
            downloadCsv("listserv-subscribers.csv", csv);
          }}
        >
          Export CSV
        </Button>
      </div>

      <Input
        label="Search subscribers"
        name="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Name or email"
      />

      {filtered.length === 0 ? (
        <p className="text-muted">No subscribers match your search.</p>
      ) : (
        <ul className="divide-y divide-line">
          {filtered.map((s) => (
            <li key={s.id} className="py-3">
              <p className="font-semibold text-charcoal">{s.full_name || "—"}</p>
              <p className="text-base text-muted">{s.email}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
