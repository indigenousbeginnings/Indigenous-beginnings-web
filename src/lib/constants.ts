export const SITE_NAME = "Indigenous Beginnings";
export const SITE_TAGLINE =
  "Reconnecting Indigenous people with their ancestral homelands through place-based cultural education, stewardship, and intergenerational learning.";
export const CONTACT_EMAIL = "indigenousbeginnings@hotmail.com";
export const SERVICE_AREAS = ["Tulalip, WA", "Nooksack, WA"] as const;
export const FOUNDED = "July 2021";

export const WORKSHOP_CATEGORIES = [
  "Weaving",
  "Plant Medicine",
  "Traditional Foods",
  "Community",
] as const;

export type WorkshopCategory = (typeof WORKSHOP_CATEGORIES)[number];

export const GALLERY_YEARS = [2026, 2025, 2024, 2023, 2022, 2021] as const;

export const PILLARS = [
  {
    title: "Traditional Weaving",
    description:
      "Cedar bark, cedar rose, and Coast Salish wool weaving with natural dyes — skills passed hand to hand.",
    href: "/workshops?category=Weaving",
  },
  {
    title: "Plant Medicine & Harvesting",
    description:
      "Stinging nettle, plants, mushrooms, and berries — respectful harvest and medicine-making with culture bearers.",
    href: "/workshops?category=Plant%20Medicine",
  },
  {
    title: "Traditional Foods & Stewardship",
    description:
      "Salmon smoking and intergenerational food ways that care for land, water, and community.",
    href: "/workshops?category=Traditional%20Foods",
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
