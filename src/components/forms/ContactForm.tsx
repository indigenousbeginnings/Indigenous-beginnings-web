"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";
import type { ActionResult } from "@/lib/types";

const initial: ActionResult | null = null;

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContactForm, initial);

  return (
    <form action={action} className="space-y-4">
      <Input label="Full name" name="full_name" required autoComplete="name" />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
      />
      <Input label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
      <TextArea
        label="Message"
        name="message"
        required
        placeholder="How can we help?"
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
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
