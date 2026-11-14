import type { GalleryItem, Subscriber, Workshop, WorkshopWithSpots } from "./types";

function daysFromNow(days: number, hour = 10) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

export function getDemoWorkshops(): Workshop[] {
  return [
    {
      id: "demo-weave-1",
      title: "Cedar Bark Weaving for Beginners",
      description:
        "Learn foundational cedar bark preparation and a simple starter weave with community culture bearers. Materials provided.",
      category: "Weaving",
      location: "Tulalip, WA",
      starts_at: daysFromNow(12, 10),
      ends_at: daysFromNow(12, 14),
      max_spots: 12,
      is_published: true,
    },
    {
      id: "demo-plant-1",
      title: "Spring Nettle Harvest & Tea",
      description:
        "Identify, respectfully harvest, and prepare stinging nettle for nourishing teas and greens. Bring closed-toe shoes.",
      category: "Plant Medicine",
      location: "Nooksack, WA",
      starts_at: daysFromNow(19, 9),
      ends_at: daysFromNow(19, 12),
      max_spots: 15,
      is_published: true,
    },
    {
      id: "demo-food-1",
      title: "Salmon Smoking with Elders",
      description:
        "Intergenerational learning around traditional salmon smoking, fire care, and food stewardship stories.",
      category: "Traditional Foods",
      location: "Tulalip, WA",
      starts_at: daysFromNow(26, 11),
      ends_at: daysFromNow(26, 16),
      max_spots: 10,
      is_published: true,
    },
    {
      id: "demo-community-1",
      title: "Community Circle & Story Sharing",
      description:
        "A welcoming gathering for adults and elders to share stories, ask questions, and connect across generations.",
      category: "Community",
      location: "Tulalip, WA",
      starts_at: daysFromNow(33, 13),
      ends_at: daysFromNow(33, 15),
      max_spots: 20,
      is_published: true,
    },
    {
      id: "demo-weave-2",
      title: "Coast Salish Wool & Natural Dyes",
      description:
        "Explore wool preparation and natural dye baths inspired by traditional Coast Salish practices.",
      category: "Weaving",
      location: "Nooksack, WA",
      starts_at: daysFromNow(40, 10),
      ends_at: daysFromNow(40, 15),
      max_spots: 8,
      is_published: true,
    },
  ];
}

const demoConfirmed: Record<string, number> = {
  "demo-weave-1": 5,
  "demo-plant-1": 9,
  "demo-food-1": 10,
  "demo-community-1": 4,
  "demo-weave-2": 2,
};

export function withDemoSpots(workshops: Workshop[]): WorkshopWithSpots[] {
  return workshops.map((w) => {
    const confirmed = demoConfirmed[w.id] ?? 0;
    return {
      ...w,
      confirmed_guests: confirmed,
      spots_remaining: Math.max(0, w.max_spots - confirmed),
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
      is_active: true,
      unsubscribe_token: "00000000-0000-4000-8000-000000000001",
      created_at: new Date().toISOString(),
    },
  ];
}
