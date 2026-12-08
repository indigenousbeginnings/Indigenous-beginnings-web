import { GetInvolved } from "@/components/home/GetInvolved";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { StoryBand } from "@/components/home/StoryBand";
import { UpcomingPreview } from "@/components/home/UpcomingPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <StoryBand />
      <UpcomingPreview />
      <GetInvolved />
    </>
  );
}
