import { galleryPublicPath } from "./gallery-url";
import type { GalleryItem, Subscriber, Workshop, WorkshopWithSpots } from "./types";
import type { WorkshopCategory } from "./constants";
import { isUnlimitedSpots } from "./utils";

export function getDemoWorkshops(): Workshop[] {
  return [
    {
      id: "demo-alder-1",
      title: "Alder Cone Gathering",
      description:
        "During our December 11 gathering, participants learned foundational wool weaving techniques while creating their own headbands. The gathering also introduced red alder identification and natural dyeing through plant specimens, including branches, cones and catkins, and educational activities.",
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

const STATIC_GALLERY_YEAR = 2026;

function photo(
  slug: string,
  filename: string,
  title: string,
  caption: string,
  category: WorkshopCategory,
): GalleryItem {
  return {
    id: `static-${slug}`,
    title,
    caption,
    category,
    year: STATIC_GALLERY_YEAR,
    image_path: filename,
    image_url: galleryPublicPath(filename),
  };
}

/** Workshop photos in public/gallery, shown with any admin uploads. */
export const STATIC_GALLERY: GalleryItem[] = [
  photo(
    "cedar-bark-basketry-base",
    "Cedar Bark Basketry Base.jpeg",
    "Cedar Bark Basketry Base",
    "Hands weaving the star-shaped start of a cedar bark basket, strips radiating from a tight center.",
    "Weaving",
  ),
  photo(
    "cedar-bark-rose-workshop",
    "Cedar Bark Rose Workshop.jpeg",
    "Cedar Bark Rose Workshop",
    "Two weavers shaping cedar bark roses at a workshop table, with finished roses and prepared bark nearby.",
    "Weaving",
  ),
  photo(
    "coast-salish-upright-loom",
    "Coast Salish Upright Loom & Wool Weaving.jpeg",
    "Coast Salish Upright Loom & Wool Weaving",
    "A weaver works at a Coast Salish upright loom while others watch, with spun wool ready on the table.",
    "Weaving",
  ),
  photo(
    "family-cedar-basket-weaving",
    "Family Cedar Basket Weaving.jpg",
    "Family Cedar Basket Weaving",
    "Family members weaving cedar bark basket bases together, with a baby seated beside them.",
    "Weaving",
  ),
  photo(
    "generations",
    "generations.jpg",
    "Three Generations of Cedar Weaving",
    "Three generations gathered at a table: an adult carries a baby while an elder guides the cedar weaving.",
    "Weaving",
  ),
  photo(
    "intergenerational-cedar-rose",
    "Intergenerational Cedar Rose Weaving.jpeg",
    "Intergenerational Cedar Rose Weaving",
    "An elder and a younger weaver shape a cedar rose together, passing the technique hand to hand.",
    "Weaving",
  ),
  photo(
    "traditional-cedar-bark-preparation",
    "Traditional Cedar Bark Preparation.jpg",
    "Traditional Cedar Bark Preparation",
    "A teacher holds prepared cedar bark strips while learners work with bark at the tables around her.",
    "Weaving",
  ),
  photo(
    "foraging",
    "foraging.jpeg",
    "Wild Stinging Nettle Foraging",
    "A harvester stands among tall stinging nettles in the forest, gathering with care.",
    "Plant Medicine",
  ),
  photo(
    "fresh-nettles",
    "Indigenous-Beginnings-1.jpg",
    "Freshly Harvested Stinging Nettles",
    "A harvester in gloves holds a fresh bunch of stinging nettle in the woods.",
    "Plant Medicine",
  ),
  photo(
    "place-based-plant-stewardship",
    "Place-Based Plant Stewardship.jpeg",
    "Place-Based Plant Stewardship",
    "A group learns with plants along a forest path, buckets and cuttings in hand.",
    "Plant Medicine",
  ),
  photo(
    "plant-medicine",
    "Plant Medicine.jpg",
    "Preparing Harvested Nettle Leaves",
    "Workshop participants trim freshly harvested nettle leaves at a table, wearing gloves.",
    "Plant Medicine",
  ),
  photo(
    "herbal-medicine-bottling",
    "Traditional Herbal Medicine Bottling.jpeg",
    "Traditional Herbal Medicine Bottling",
    "Herbal medicine is poured from a large jar into small amber bottles at a kitchen sink.",
    "Plant Medicine",
  ),
  photo(
    "winter-forest-gathering",
    "Winter Forest Gathering & Harvesting.jpeg",
    "Winter Forest Gathering & Harvesting",
    "Harvesters with paper bags gather plants on a winter forest floor among ferns and fallen wood.",
    "Plant Medicine",
  ),
  photo(
    "nettle-pesto",
    "Foraged Stinging Nettle Pesto & Pasta.jpg",
    "Foraged Stinging Nettle Pesto & Pasta",
    "Nettle pesto is tossed with pasta beside a stone mortar, olive oil, lemon, and toast.",
    "Traditional Foods",
  ),
  photo(
    "generational-teachings",
    "generational-teachings.jpg",
    "Generational Salmon Net Teachings",
    "A teacher and a younger learner work a salmon net together, the mesh hanging between them.",
    "Traditional Foods",
  ),
  photo(
    "mending-a-green-net",
    "Mending a Green Net.jpg",
    "Mending a Green Net",
    "A net maker seated at a wooden bench works a green fishing net, with floats coiled beside him.",
    "Traditional Foods",
  ),
  photo(
    "net-mending",
    "net-mending.jpeg",
    "Measuring Salmon Net Mesh",
    "A teacher checks the mesh of a green salmon net with a gauge so the openings stay even.",
    "Traditional Foods",
  ),
  photo(
    "fishing-net-construction",
    "Traditional Fishing Net Construction.jpg",
    "Traditional Fishing Net Construction",
    "A group builds a fishing net indoors, one person stretching the line while others tie and watch.",
    "Traditional Foods",
  ),
  photo(
    "ancestral-homeland-stewardship",
    "Ancestral Homeland Stewardship.jpg",
    "Ancestral Homeland Stewardship",
    "Youth and adults plant across an open field bordered by deciduous trees, caring for the land together.",
    "Community",
  ),
  photo(
    "community",
    "community.jpg",
    "Indigenous Beginnings Community Gathering",
    "Indigenous Beginnings community members of all ages pose together indoors after a gathering.",
    "Community",
  ),
  photo(
    "community-gathering-on-the-land",
    "Indigenous Beginnings Community Gathering.jpeg",
    "Community Gathering on the Land",
    "Children and adults stand together in a wide field, gathered on the land under an open sky.",
    "Community",
  ),
  photo(
    "community-harvest",
    "Indigenous-Beginnings-gathering.jpg",
    "Community Harvest Gathering",
    "Families pose in a forest clearing with buckets and bags of freshly gathered plants.",
    "Community",
  ),
  photo(
    "planting",
    "planting.jpg",
    "Youth & Adult Native Plant Restoration",
    "An adult and two children plant a native seedling in a grassy field during restoration work.",
    "Community",
  ),
  photo(
    "stewards",
    "stewards.jpg",
    "Next-Generation Land Stewards",
    "Children help plant a young conifer, one holding the seedling while another works the planting bar.",
    "Community",
  ),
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
