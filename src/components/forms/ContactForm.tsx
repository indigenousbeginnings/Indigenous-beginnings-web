"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, TextArea } from "@/components/ui/Input";
import { CONTACT_REASONS } from "@/lib/content";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

type Props = {
  defaultReason?: string;
};

function normalizeReason(value: string | undefined) {
  if (!value) return "general";
  return CONTACT_REASONS.some((reason) => reason.value === value) ? value : "general";
}

export function ContactForm({ defaultReason }: Props) {
  const initialReason = useMemo(() => normalizeReason(defaultReason), [defaultReason]);
  const [state, setState] = useState<FormState>({ status: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState({ status: "loading" });

    const joinMailingList = formData.get("join_mailing_list") === "on";
    const email = String(formData.get("email") || "");
    const name = String(formData.get("name") || "");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          organization: formData.get("organization") || undefined,
          reason: formData.get("reason") || undefined,
          message: formData.get("message"),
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

      if (joinMailingList) {
        await fetch("/api/listserv", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            full_name: name,
            source: "contact-opt-in",
          }),
        });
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

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input label="Name" name="name" required autoComplete="name" />
      <Input label="Email" name="email" type="email" required autoComplete="email" />
      <Input label="Organization (optional)" name="organization" autoComplete="organization" />
      <Select label="Reason" name="reason" defaultValue={initialReason}>
        {CONTACT_REASONS.map((reason) => (
          <option key={reason.value} value={reason.value}>
            {reason.label}
          </option>
        ))}
      </Select>
      <TextArea label="Message" name="message" required />
      <div className="flex items-start gap-3">
        <input
          id="join_mailing_list"
          name="join_mailing_list"
          type="checkbox"
          className="mt-1.5 h-5 w-5 rounded border-line text-cedar focus-visible:outline-cedar"
        />
        <label htmlFor="join_mailing_list" className="text-base text-charcoal">
          Join our mailing list (optional)
        </label>
      </div>
      <Button type="submit" disabled={state.status === "loading"}>
        {state.status === "loading" ? "Sending…" : "Send message"}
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
