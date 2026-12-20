/**
 * Public copy taken from the website task. Do not add unapproved claims,
 * statistics, legal text, or held stories here.
 */

export const SLOGAN = "Bringing culture to the people.";

export const HOME = {
  headline: "Reawakening knowledge across generations",
  subheadline:
    "Indigenous Beginnings creates free, place-based opportunities for Native people to reconnect with cultural knowledge, ancestral practices, lands, waters and community.",
  whoWeAre:
    "Indigenous Beginnings is a Native-led nonprofit established in 2021. Our work is currently rooted in the Nooksack and Tulalip communities, with a commitment to creating opportunities for Indigenous people beyond these communities.",
  featuredStoryTitle: "Reawakening the Art of Weaving",
  featuredStoryBody:
    "During our December 11 gathering, participants learned foundational wool weaving techniques while creating their own headbands. The gathering also introduced red alder identification and natural dyeing through plant specimens, including branches, cones and catkins, and educational activities.",
  upcomingEmpty: "New gatherings coming soon.",
  supportBody:
    "Access to cultural learning should not depend on someone’s ability to pay. Your contribution helps keep gatherings free by supporting cultural educators, workshop materials and gathering spaces.",
  stayConnected:
    "Be among the first to hear about upcoming gatherings and registration opportunities.",
} as const;

export const WORK_AREAS = [
  {
    id: "first-foods",
    title: "First Foods",
    summary: "Traditional food harvesting, preparation and preservation.",
    image: "Foraged Stinging Nettle Pesto & Pasta.jpg",
    imageAlt: "Foraged stinging nettle pesto and pasta from a traditional foods gathering",
    related: [
      { href: "/gatherings", label: "Gatherings" },
      { href: "/stories#restoring-salmon-habitat", label: "Restoring Salmon Habitat" },
    ],
  },
  {
    id: "cultural-arts",
    title: "Cultural Arts",
    summary: "Wool weaving, natural dyes, cedar weaving and other traditional practices.",
    image: "Coast Salish Upright Loom & Wool Weaving.jpeg",
    imageAlt: "A weaver working at a Coast Salish upright loom",
    related: [
      { href: "/stories#reawakening-weaving", label: "Reawakening the Art of Weaving" },
      { href: "/stories#bringing-weaving-public-spaces", label: "Bringing Weaving Into Public Spaces" },
    ],
  },
  {
    id: "traditional-medicines",
    title: "Traditional Medicines",
    summary: "Plant identification, respectful harvesting and traditional medicine-making.",
    image: "Plant Medicine.jpg",
    imageAlt: "Workshop participants preparing harvested nettle leaves",
    related: [{ href: "/gatherings", label: "Gatherings" }],
  },
  {
    id: "land-water-stewardship",
    title: "Land & Water Stewardship",
    summary: "Habitat restoration, reciprocity and place-based education.",
    image: "planting.jpg",
    imageAlt: "An adult and children planting a native seedling during restoration work",
    related: [
      { href: "/stories#restoring-salmon-habitat", label: "Restoring Salmon Habitat" },
      { href: "/gatherings", label: "Gatherings" },
    ],
  },
] as const;

export const ABOUT = {
  values: [
    "Community-Led Learning",
    "Accessibility",
    "Reciprocity",
    "Cultural Knowledge Protection",
    "Intergenerational Learning",
  ],
  founderName: "Stephanie Cultee",
  founderDetails: [
    "Nooksack Indian Tribe",
    "Charles Cultee",
    "four Tulalip children",
    "BS Native Environmental Science at Northwest Indian College",
    "yearlong Coast Salish wool weaving program",
    "childhood thimbleberry shoots memory",
  ],
  boardProfiles: [
    { name: "Michael Rios" },
    { name: "Rick Jimmie" },
  ],
} as const;

export const GATHERINGS = {
  upcomingEmpty:
    "New gatherings coming soon. Join our mailing list to receive announcements and registration information.",
  pastArchiveSummary: HOME.featuredStoryBody,
  pastArchiveImages: [
    {
      filename: "Coast Salish Upright Loom & Wool Weaving.jpeg",
      alt: "Wool weaving at a Coast Salish upright loom",
    },
    {
      filename: "Family Cedar Basket Weaving.jpg",
      alt: "Family members weaving together at a gathering table",
    },
  ],
} as const;

export const STORIES_INTRO =
  "Our gatherings provide opportunities for people to establish relationships within their communities, develop practical skills and participate in cultural activities.";

export const PUBLISHED_STORIES = [
  {
    id: "reawakening-weaving",
    title: "Reawakening the Art of Weaving",
    body: HOME.featuredStoryBody,
    image: "Coast Salish Upright Loom & Wool Weaving.jpeg",
    imageAlt: "Participants learning wool weaving techniques",
  },
  {
    id: "bringing-weaving-public-spaces",
    title: "Bringing Weaving Into Public Spaces",
    body: "Edmonds Historical Museum",
    image: "Cedar Bark Rose Workshop.jpeg",
    imageAlt: "Weavers shaping cedar bark roses at a workshop table",
  },
  {
    id: "restoring-salmon-habitat",
    title: "Restoring Salmon Habitat",
    body: "Whatcom Land Trust, South Fork Nooksack River",
    image: "Ancestral Homeland Stewardship.jpg",
    imageAlt: "Community members planting across an open field",
  },
] as const;

export const HELD_PARTICIPANT_STORIES = [
  { id: "finding-belonging", title: "Finding a Sense of Belonging" },
  { id: "learning-to-entrepreneurship", title: "From Learning to Entrepreneurship" },
] as const;

export const RESOURCE_CATEGORIES = [
  { id: "first-foods-medicines", title: "First Foods & Medicines", items: [] as ResourceItem[] },
  { id: "cultural-arts", title: "Cultural Arts", items: [] as ResourceItem[] },
  {
    id: "indigenous-knowledge-data-sovereignty",
    title: "Indigenous Knowledge & Data Sovereignty",
    items: [] as ResourceItem[],
  },
  { id: "community-organizations", title: "Community Organizations", items: [] as ResourceItem[] },
  {
    id: "cultural-educators",
    title: "Cultural Educators",
    items: [] as ResourceItem[],
  },
] as const;

export type ResourceItem = {
  title: string;
  href?: string;
  summary?: string;
  published: boolean;
};

export const SALMON_CIRCLE = [
  { name: "Egg", amount: "$25", meaning: "New beginnings" },
  { name: "Alevin", amount: "$50", meaning: "Nurturing growth" },
  { name: "Fry", amount: "$100", meaning: "Learning and exploration" },
  { name: "Smolt", amount: "$250", meaning: "Preparing for new journeys" },
  { name: "Adult Salmon", amount: "$500", meaning: "Strength and resilience" },
  { name: "Returning Salmon", amount: "$2,000+", meaning: "Giving back to future generations" },
] as const;

export const DONATION_FALLBACK =
  "Online giving link coming soon — email indigenousbeginnings@hotmail.com to support";

export const SALMON_CIRCLE_NOTE = "Choose any amount and give once or on a recurring basis.";

export const CONTACT_REASONS = [
  { value: "general", label: "General inquiry" },
  { value: "volunteer", label: "Volunteer" },
  { value: "educator", label: "Share knowledge / educator" },
  { value: "partner", label: "Partnership" },
  { value: "gathering", label: "Gathering registration" },
  { value: "donation", label: "Donation" },
] as const;

export const NAV_ITEMS = [
  { href: "/", label: "Home", mobileLabel: "Home" },
  { href: "/about", label: "About Us", mobileLabel: "About Us" },
  { href: "/our-work", label: "Our Work", mobileLabel: "Our Work" },
  { href: "/gatherings", label: "Gatherings", mobileLabel: "Gatherings" },
  {
    href: "/stories",
    label: "Stories",
    mobileLabel: "Community Impact & Stories",
  },
  { href: "/resources", label: "Resources", mobileLabel: "Resources" },
  { href: "/get-involved", label: "Get Involved", mobileLabel: "Get Involved" },
  { href: "/get-involved#salmon-circle", label: "Donate", mobileLabel: "Donate" },
  { href: "/contact", label: "Contact", mobileLabel: "Contact" },
] as const;
