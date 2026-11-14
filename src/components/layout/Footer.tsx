import Link from "next/link";
import { DragonflyEmblem } from "@/components/brand/DragonflyEmblem";
import { CONTACT_EMAIL, SERVICE_AREAS, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-sand/70 texture-band">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <DragonflyEmblem className="h-12 w-12" />
            <p className="font-display text-2xl text-cedar">{SITE_NAME}</p>
          </div>
          <p className="max-w-md text-base text-muted">{SITE_TAGLINE}</p>
          <p className="text-sm text-muted">
            A Tulalip &amp; Nooksack, WA grassroots 501(c)(3) nonprofit founded in 2021 by
            Stephanie Cultee.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-charcoal">Explore</h2>
          <ul className="mt-3 space-y-2">
            {[
              ["About", "/about"],
              ["Workshops", "/workshops"],
              ["Gallery", "/gallery"],
              ["Donate", "/donate"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="tap-target inline-flex items-center text-base text-cedar underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xl text-charcoal">Reach us</h2>
          <ul className="mt-3 space-y-2 text-base text-muted">
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="tap-target inline-flex items-center text-cedar underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            {SERVICE_AREAS.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line/80 py-4 text-center text-sm text-muted">
        © {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
