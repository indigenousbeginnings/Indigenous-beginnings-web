"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { adminLogin } from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { ActionResult } from "@/lib/types";

const initial: ActionResult | null = null;

export function LoginForm({ nextPath = "/admin" }: { nextPath?: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState(adminLogin, initial);

  useEffect(() => {
    if (state?.success) {
      router.push(nextPath);
      router.refresh();
    }
  }, [state, router, nextPath]);

  return (
    <form action={action} className="space-y-4">
      <Input label="Email" name="email" type="email" required autoComplete="username" />
      <Input
        label="Password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
      />
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
      {state && !state.success ? (
        <p className="text-danger" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
