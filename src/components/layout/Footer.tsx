import { DragonflyEmblem } from "@/components/brand/DragonflyEmblem";
import { ListservForm } from "@/components/forms/ListservForm";
import { SERVICE_AREAS, SITE_NAME } from "@/lib/constants";

const FOOTER_CONTACT_EMAIL = "indigenousbeginnings@hotmail.com";

export function Footer() {
  return (
    <footer className="mt-auto bg-forest text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-8 md:items-start">
        <div className="flex flex-col items-start gap-4">
          <DragonflyEmblem className="h-16 w-16 sm:h-20 sm:w-20" />
          <p className="font-display text-xl text-white">{SITE_NAME}</p>
          <p className="max-w-xs text-sm text-white/75">
            A Tulalip &amp; Nooksack grassroots 501(c)(3) nonprofit founded in 2021.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl text-white">Join Our Workshop Listserv</h2>
          <p className="mt-2 mb-4 text-sm text-white/80">
            Get notified about seasonal gatherings in Tulalip and Nooksack.
          </p>
          <ListservForm tone="dark" />
        </div>

        <div>
          <h2 className="font-display text-xl text-white">Contact</h2>
          <ul className="mt-3 space-y-2 text-base text-white/85">
            <li>
              <a
                href={`mailto:${FOOTER_CONTACT_EMAIL}`}
                className="tap-target inline-flex items-center text-white underline-offset-4 hover:underline"
              >
                {FOOTER_CONTACT_EMAIL}
              </a>
            </li>
            {SERVICE_AREAS.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-sm text-white/65">
        © {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
