"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [state, setState] = useState<FormState>({ status: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setState({ status: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("full_name") || formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone") || undefined,
          subject: formData.get("subject") || undefined,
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
      <Input label="Full name" name="full_name" required autoComplete="name" />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
      />
      <Input label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
      <Input label="Subject (optional)" name="subject" />
      <TextArea
        label="Message"
        name="message"
        required
        placeholder="How can we help?"
      />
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
