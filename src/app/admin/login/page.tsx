import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";
import { DragonflyEmblem } from "@/components/brand/DragonflyEmblem";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export const instant = false;

type Props = {
  searchParams: Promise<{ next?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const { next } = await searchParams;
  const nextPath = next?.startsWith("/admin") ? next : "/admin";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="mb-6 flex items-center gap-3">
        <DragonflyEmblem className="h-14 w-14" />
        <div>
          <h1 className="font-display text-3xl text-cedar">Admin login</h1>
          <p className="text-base text-muted">Sign in with your Supabase Auth account.</p>
        </div>
      </div>
      <LoginForm nextPath={nextPath} />
    </div>
  );
}
