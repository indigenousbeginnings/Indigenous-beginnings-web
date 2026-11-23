import type { GalleryItem, Subscriber, Workshop, WorkshopWithSpots } from "./types";
import { isUnlimitedSpots } from "./utils";

export function getDemoWorkshops(): Workshop[] {
  return [
    {
      id: "demo-alder-1",
      title: "Alder Cone Gathering",
      description:
        "Join Indigenous Beginnings for a community gathering to harvest alder cones for traditional natural dyeing and plant stewardship. Tentative date and time—RSVP to receive updates.",
      category: "Plant Medicine",
      location: "Nooksack Market Center",
      event_date: "2026-12-11T12:30:00-08:00",
      ends_at: null,
      status_badge: "Open Gathering — All Welcome",
      max_spots: null,
      is_published: true,
    },
  ];
}

const demoConfirmed: Record<string, number> = {
  "demo-alder-1": 0,
};

export function withDemoSpots(workshops: Workshop[]): WorkshopWithSpots[] {
  return workshops.map((w) => {
    const confirmed = demoConfirmed[w.id] ?? 0;
    return {
      ...w,
      confirmed_guests: confirmed,
      spots_remaining: isUnlimitedSpots(w.max_spots)
        ? Number.MAX_SAFE_INTEGER
        : Math.max(0, (w.max_spots ?? 0) - confirmed),
    };
  });
}

export const DEMO_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Cedar rose practice",
    caption: "Learners shaping cedar roses during a beginner weaving day in Tulalip.",
    category: "Weaving",
    year: 2025,
    image_path: "demo/cedar-rose.svg",
    image_url: "/gallery/placeholder-weaving.svg",
  },
  {
    id: "g2",
    title: "Nettle harvest walk",
    caption: "Respectful harvesting of stinging nettle with plant teachers.",
    category: "Plant Medicine",
    year: 2025,
    image_path: "demo/nettle.svg",
    image_url: "/gallery/placeholder-plants.svg",
  },
  {
    id: "g3",
    title: "Smokehouse morning",
    caption: "Elders and youth tending salmon at the smokehouse.",
    category: "Traditional Foods",
    year: 2024,
    image_path: "demo/salmon.svg",
    image_url: "/gallery/placeholder-foods.svg",
  },
  {
    id: "g4",
    title: "Wool dye baths",
    caption: "Natural dye pots warming for Coast Salish wool work.",
    category: "Weaving",
    year: 2024,
    image_path: "demo/wool.svg",
    image_url: "/gallery/placeholder-weaving.svg",
  },
  {
    id: "g5",
    title: "Berry gathering",
    caption: "Community members gathering berries for food and medicine.",
    category: "Plant Medicine",
    year: 2023,
    image_path: "demo/berries.svg",
    image_url: "/gallery/placeholder-plants.svg",
  },
  {
    id: "g6",
    title: "Founding circle",
    caption: "Early community circle after Indigenous Beginnings was founded in 2021.",
    category: "Community",
    year: 2021,
    image_path: "demo/circle.svg",
    image_url: "/gallery/placeholder-community.svg",
  },
  {
    id: "g7",
    title: "Cedar bark prep",
    caption: "Preparing cedar bark strips for weaving.",
    category: "Weaving",
    year: 2023,
    image_path: "demo/bark.svg",
    image_url: "/gallery/placeholder-weaving.svg",
  },
  {
    id: "g8",
    title: "Intergenerational lunch",
    caption: "Sharing traditional foods after a stewardship workshop.",
    category: "Traditional Foods",
    year: 2022,
    image_path: "demo/lunch.svg",
    image_url: "/gallery/placeholder-foods.svg",
  },
];

export function getDemoSubscribers(): Subscriber[] {
  return [
    {
      id: "s1",
      email: "community@example.com",
      full_name: "Community Member",
      source: "demo",
      is_active: true,
      unsubscribe_token: "00000000-0000-4000-8000-000000000001",
      created_at: new Date().toISOString(),
    },
  ];
}
