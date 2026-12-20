import Link from "next/link";
import { DragonflyEmblem } from "@/components/brand/DragonflyEmblem";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { SocialHandle } from "@/components/layout/SocialHandle";
import { NAV_ITEMS, SLOGAN } from "@/lib/content";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";
import { SHOW_PHOTOGRAPHY_NOTICE, SHOW_PRIVACY_POLICY } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-auto bg-forest text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-8 md:items-start">
        <div className="flex flex-col items-start gap-4">
          <DragonflyEmblem className="h-16 w-16 sm:h-20 sm:w-20" />
          <p className="font-display text-xl text-white">{SITE_NAME}</p>
          <p className="max-w-xs text-base text-white/85">{SLOGAN}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-xl text-white">Explore</h2>
          <ul className="mt-3 space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="tap-target inline-flex items-center text-white/90 underline-offset-4 hover:underline"
                >
                  {item.mobileLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-xl text-white">Contact</h2>
          <ul className="mt-3 space-y-3 text-base text-white/90">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="tap-target inline-flex items-center text-white underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <Link
                href="/get-involved#salmon-circle"
                className="tap-target inline-flex items-center text-white underline-offset-4 hover:underline"
              >
                Donate
              </Link>
            </li>
            <li>
              <SocialHandle className="text-white/90" linkClassName="text-white" />
            </li>
            {SHOW_PRIVACY_POLICY ? (
              <li>
                <Link
                  href="/privacy"
                  className="tap-target inline-flex items-center text-white underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
            ) : null}
            {SHOW_PHOTOGRAPHY_NOTICE ? (
              <li>
                <Link
                  href="/resources#photography-notice"
                  className="tap-target inline-flex items-center text-white underline-offset-4 hover:underline"
                >
                  Cultural Knowledge &amp; Media Use Notice
                </Link>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm text-white/75">
        © <CopyrightYear /> {SITE_NAME}
      </div>
    </footer>
  );
}
