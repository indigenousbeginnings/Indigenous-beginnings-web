export const SITE_NAME = "Indigenous Beginnings";
export const SITE_TAGLINE =
  "Reconnecting Indigenous people with their ancestral homelands through place-based cultural education, stewardship, and intergenerational learning.";
export const CONTACT_EMAIL = "indigenousbeginningswa@gmail.com";
export const SERVICE_AREAS = ["Tulalip, WA", "Nooksack, WA"] as const;
export const FOUNDED = "July 2021";

export const WORKSHOP_CATEGORIES = [
  "Weaving",
  "Plant Medicine",
  "Traditional Foods",
  "Community",
] as const;

export type WorkshopCategory = (typeof WORKSHOP_CATEGORIES)[number];

export const PILLARS = [
  {
    title: "Weaving & Cedar Arts",
    description:
      "Cedar bark roses, baskets, and Coast Salish wool weaving — skills passed hand to hand across generations.",
    href: "/gallery",
    image: "Cedar Bark Rose Workshop.jpeg",
    cta: "Explore the Gallery",
  },
  {
    title: "Plant Medicine & Stewardship",
    description:
      "Respectful harvest and medicine-making with culture bearers — rooted in place and seasonal knowledge.",
    href: "/workshops",
    image: "foraging.jpeg",
    cta: "See Workshops",
  },
  {
    title: "Traditional Foods & Harvesting",
    description:
      "Fishing nets, harvest practices, and food ways that care for land, water, and community.",
    href: "/workshops",
    image: "Traditional Fishing Net Construction.jpg",
    cta: "Join a Gathering",
  },
] as const;

export const NEWS_LINKS = [
  {
    title: "Indigenous Beginnings featured in Tulalip News",
    outlet: "Tulalip News",
    summary:
      "Coverage of community workshops reconnecting adults and elders with ancestral skills in Tulalip and Nooksack.",
    href: "https://www.tulalipnews.com/",
  },
  {
    title: "Place-based cultural education on the Coast Salish Sea",
    outlet: "Tulalip News",
    summary:
      "Highlights of weaving, plant medicine, and traditional foods gatherings hosted by Indigenous Beginnings.",
    href: "https://www.tulalipnews.com/",
  },
] as const;
