"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ListservForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>({ status: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState({ status: "loading" });

    try {
      const res = await fetch("/api/listserv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          full_name: formData.get("full_name") || undefined,
          source: compact ? "home-compact" : "website",
        }),
      });
      const data = (await res.json()) as { success: boolean; message: string };
      if (!res.ok || !data.success) {
        setState({
          status: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
        return;
      }
      setState({ status: "success", message: data.message });
      form.reset();
    } catch {
      setState({
        status: "error",
        message: "Network error. Please try again.",
      });
    }
  }

  if (compact) {
    return (
      <form onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row sm:items-end">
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
        <Button type="submit" disabled={state.status === "loading"} className="sm:mb-0.5">
          {state.status === "loading" ? "Joining…" : "Join listserv"}
        </Button>
        {state.status === "success" || state.status === "error" ? (
          <p
            className={`basis-full text-sm ${state.status === "success" ? "text-moss" : "text-danger"}`}
            role="status"
          >
            {state.message}
          </p>
        ) : null}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input label="Full name" name="full_name" autoComplete="name" />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
      />
      <Button type="submit" disabled={state.status === "loading"}>
        {state.status === "loading" ? "Joining…" : "Join Our Workshop Listserv"}
      </Button>
      {state.status === "success" || state.status === "error" ? (
        <p
          className={`text-base ${state.status === "success" ? "text-moss" : "text-danger"}`}
          role="status"
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
