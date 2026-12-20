import { notFound } from "next/navigation";
import { SHOW_PRIVACY_POLICY } from "@/lib/site-config";

export default function PrivacyPage() {
  if (!SHOW_PRIVACY_POLICY) notFound();
  return null;
}
