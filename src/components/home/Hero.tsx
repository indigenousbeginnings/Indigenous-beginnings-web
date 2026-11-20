import { Button } from "@/components/ui/Button";
import { DragonflyEmblem } from "@/components/brand/DragonflyEmblem";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -left-16 top-10 h-64 w-64 rounded-full bg-cedar/10 blur-3xl animate-ember" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-moss/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236E3B2E' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative mx-auto grid min-h-[78vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div className="space-y-6">
          <p className="animate-fade-up font-display text-4xl leading-none text-cedar sm:text-5xl md:text-6xl">
            {SITE_NAME}
          </p>
          <p className="animate-fade-up-delay max-w-xl text-lg text-charcoal sm:text-xl">
            {SITE_TAGLINE}
          </p>
          <div className="animate-fade-up-delay-2 flex flex-col gap-3 sm:flex-row">
            <Button href="/workshops">Upcoming Workshops</Button>
            <Button href="/donate" variant="secondary">
              Support Our Work
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="animate-drift relative">
            <DragonflyEmblem
              className="h-56 w-56 sm:h-72 sm:w-72"
              priority
            />
            <div
              className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-sand via-parchment to-moss/10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
