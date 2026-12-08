import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { galleryPublicPath } from "@/lib/gallery-url";

export function GetInvolved() {
  return (
    <section
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
      aria-labelledby="involved-heading"
    >
      <Image
        src={galleryPublicPath("Ancestral Homeland Stewardship.jpg")}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#18362a]/85" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <h2
          id="involved-heading"
          className="font-display text-3xl text-white sm:text-4xl md:text-5xl"
        >
          Get Involved
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col items-center text-center">
            <h3 className="font-display text-2xl text-white">Gather &amp; Learn</h3>
            <p className="mt-3 max-w-sm text-base text-white/90">
              Attend seasonal workshops in Tulalip and Nooksack — weaving, plant medicine,
              harvesting, and traditional foods with community culture bearers.
            </p>
            <Button href="/workshops" className="mt-6 bg-ochre hover:bg-cedar">
              View Workshops
            </Button>
          </div>

          <div className="flex flex-col items-center text-center">
            <h3 className="font-display text-2xl text-white">Support Our Work</h3>
            <p className="mt-3 max-w-sm text-base text-white/90">
              Fund elder honorariums, cedar and harvesting supplies, and the gatherings that keep
              ancestral knowledge alive.
            </p>
            <Button href="/donate" variant="outline" className="mt-6">
              Donate Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
