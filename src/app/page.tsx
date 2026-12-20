import { GetInvolved } from "@/components/home/GetInvolved";
import { Hero } from "@/components/home/Hero";
import { Pillars } from "@/components/home/Pillars";
import { StoryBand } from "@/components/home/StoryBand";
import { UpcomingPreview } from "@/components/home/UpcomingPreview";
import { WhoWeAre } from "@/components/home/WhoWeAre";

export const instant = false;

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Pillars />
      <StoryBand />
      <UpcomingPreview />
      <GetInvolved />
    </>
  );
}
