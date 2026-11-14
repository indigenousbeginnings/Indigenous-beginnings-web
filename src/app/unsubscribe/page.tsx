import type { Metadata } from "next";
import { unsubscribeByToken } from "@/app/actions/listserv";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Unsubscribe",
};

export const instant = false;

type Props = {
  searchParams: Promise<{ token?: string }>;
};

export default async function UnsubscribePage({ searchParams }: Props) {
  const { token } = await searchParams;
  const result = token
    ? await unsubscribeByToken(token)
    : { success: false, message: "Missing unsubscribe token." };

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl text-cedar">Workshop listserv</h1>
      <p
        className={`mt-4 text-lg ${result.success ? "text-moss" : "text-danger"}`}
        role="status"
      >
        {result.message}
      </p>
      <Button href="/" className="mt-8" variant="secondary">
        Return home
      </Button>
    </div>
  );
}
