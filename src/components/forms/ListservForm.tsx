"use client";

import { useActionState } from "react";
import { subscribeToListserv } from "@/app/actions/listserv";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { ActionResult } from "@/lib/types";

const initial: ActionResult | null = null;

export function ListservForm({ compact = false }: { compact?: boolean }) {
  const [state, action, pending] = useActionState(subscribeToListserv, initial);

  if (compact) {
    return (
      <form action={action} className="flex w-full flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input
            label="Email for workshop updates"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>
        <Button type="submit" disabled={pending} className="sm:mb-0.5">
          {pending ? "Joining…" : "Join listserv"}
        </Button>
        {state ? (
          <p
            className={`basis-full text-sm ${state.success ? "text-moss" : "text-danger"}`}
            role="status"
          >
            {state.message}
          </p>
        ) : null}
      </form>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <Input label="Full name" name="full_name" autoComplete="name" />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Joining…" : "Join Our Workshop Listserv"}
      </Button>
      {state ? (
        <p
          className={`text-base ${state.success ? "text-moss" : "text-danger"}`}
          role="status"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
