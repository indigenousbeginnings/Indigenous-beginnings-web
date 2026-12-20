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
    paragraphs: [
      "Our first foods are an essential part of our health, identity and relationships with the natural world. Participants learn to identify, harvest, prepare and preserve traditional foods while exploring seasonal harvesting practices, food sovereignty and honorable harvest protocols.",
    ],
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
    paragraphs: [
      "Teachings are embedded within the cultural arts we practice. Through wool weaving, cedar weaving, natural dyeing and other traditional practices, participants learn techniques alongside the teachings associated with each practice.",
      "We collaborate with local cultural practitioners to provide learning opportunities grounded in community knowledge.",
    ],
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
    paragraphs: [
      "Our gatherings introduce participants to plant identification, natural habitats, responsible harvesting and traditional medicine-making. Whenever possible, learning takes place in the field, allowing participants to observe plants within their natural environments.",
      "We respect cultural protocols and the boundaries established by knowledge holders regarding the sharing of medicinal knowledge.",
    ],
    image: "Plant Medicine.jpg",
    imageAlt: "Workshop participants preparing harvested nettle leaves",
    related: [{ href: "/gatherings", label: "Gatherings" }],
  },
  {
    id: "land-water-stewardship",
    title: "Land & Water Stewardship",
    summary: "Habitat restoration, reciprocity and place-based education.",
    paragraphs: [
      "Through habitat restoration, native plantings and place-based education, participants learn how the health of our lands and waters influences the availability of traditional foods and medicines.",
      "Our stewardship activities incorporate community teachings that acknowledge our responsibilities to the places and resources that sustain us.",
    ],
    image: "planting.jpg",
    imageAlt: "An adult and children planting a native seedling during restoration work",
    related: [
      { href: "/stories#restoring-salmon-habitat", label: "Restoring Salmon Habitat" },
      { href: "/gatherings", label: "Gatherings" },
    ],
  },
] as const;

export const ABOUT = {
  story: [
    "Indigenous Beginnings was founded in 2021 by Stephanie Cultee, a citizen of the Nooksack Indian Tribe, after recognizing barriers that many Native people face in accessing cultural knowledge and teachings.",
    "While pursuing her education, Stephanie gained a deeper understanding of how government assimilation policies disrupted the intergenerational transfer of Indigenous knowledge. This understanding inspired her to create opportunities for Native people to reconnect with cultural practices, knowledge holders and their communities.",
    "Indigenous Beginnings began as a shared learning journey. As Stephanie created opportunities for others to explore cultural practices, she was also searching for her own gifts. Through this journey, she discovered her passion for Coast Salish weaving.",
  ],
  mission:
    "To strengthen cultural continuity through accessible, community-led learning opportunities that empower Indigenous people to reconnect with ancestral knowledge, discover their gifts and carry teachings forward to future generations.",
  vision:
    "We envision generations of Indigenous people who are confident in their cultural identities, connected to their communities and equipped to carry cultural knowledge and responsibilities forward.",
  values: [
    {
      title: "Community-Led Learning",
      body: "We honor local knowledge holders and recognize the importance of learning within the communities where teachings originate.",
    },
    {
      title: "Accessibility",
      body: "We work to remove barriers that prevent people and families from participating in cultural learning.",
    },
    {
      title: "Reciprocity",
      body: "We recognize our responsibilities to give back to the lands and waters that sustain us.",
    },
    {
      title: "Cultural Knowledge Protection",
      body: "We respect the authority of Indigenous knowledge holders to determine how, when and with whom cultural knowledge is shared.",
    },
    {
      title: "Intergenerational Learning",
      body: "We welcome opportunities for generations to learn together and pass teachings forward.",
    },
  ],
  founder: [
    "Stephanie Cultee is a citizen of the Nooksack Indian Tribe, wife to Tulalip tribal member Charles Cultee, and mother of four Tulalip children. Her family and community relationships have shaped her connections to both the Nooksack and Tulalip communities.",
    "She holds a bachelor’s degree in Native Environmental Science from Northwest Indian College and completed a yearlong Coast Salish wool weaving program.",
    "Her connection to cultural practices began in childhood, with some of her earliest memories being alongside her family harvesting thimbleberry shoots.",
    "Through founding Indigenous Beginnings, Stephanie discovered her passion for Coast Salish weaving. She is committed to creating opportunities for others to explore their own interests and strengthen their cultural identities.",
  ],
  boardProfiles: [{ name: "Michael Rios" }, { name: "Rick Jimmie" }],
} as const;

export const GATHERINGS = {
  joinUs:
    "Indigenous Beginnings offers free workshops and gatherings throughout the year. Beginners are welcome unless otherwise noted. Our gatherings primarily serve Indigenous people but are open to anyone interested in participating, unless specific cultural protocols or eligibility requirements apply.",
  whatToExpect: [
    "Expect a welcoming, hands-on learning environment with opportunities to learn from instructors and fellow participants. We usually provide the materials and supplies at no cost.",
    "We recognize that childcare can be a barrier to participation and welcome families with children. Some activities may have age recommendations or safety considerations.",
  ],
  registration: [
    "Some gatherings have limited capacity due to available materials, equipment or gathering space. Advance registration is encouraged. If a gathering reaches capacity, participants may join a waitlist. Please notify us if you cannot attend so another participant can take your space.",
  ],
  whatToBring:
    "Dress appropriately for the activity and weather, bring water and snacks as needed, and bring your own tools if preferred. Additional instructions will be provided for individual gatherings.",
  upcomingEmpty:
    "New gatherings coming soon. Join our mailing list to receive announcements and registration information.",
  pastArchiveSummary:
    "At our December 11 gathering, participants learned the fundamentals of wool weaving, including the tabby weave pattern, while creating their own headbands. Branches, cones and catkins, along with educational materials, introduced participants to red alder identification and natural dyeing.",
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
    body: "At our December 11 gathering, participants learned the fundamentals of wool weaving, including the tabby weave pattern, while creating their own headbands. Branches, cones and catkins, along with educational materials, introduced participants to red alder identification and natural dyeing.",
    image: "Coast Salish Upright Loom & Wool Weaving.jpeg",
    imageAlt: "Participants learning wool weaving techniques",
  },
  {
    id: "bringing-weaving-public-spaces",
    title: "Bringing Weaving Into Public Spaces",
    body: "Indigenous Beginnings has provided weaving demonstrations at the Edmonds Historical Museum, creating opportunities for visitors to learn about Coast Salish wool weaving and engage directly with a cultural practitioner.",
    image: "Cedar Bark Rose Workshop.jpeg",
    imageAlt: "Weavers shaping cedar bark roses at a workshop table",
  },
  {
    id: "restoring-salmon-habitat",
    title: "Restoring Salmon Habitat",
    body: "Through collaborative restoration efforts with Whatcom Land Trust, participants planted native trees along the South Fork Nooksack River. The gathering connected habitat restoration with traditional teachings about salmon and our ongoing responsibilities to protect their habitat.",
    image: "Ancestral Homeland Stewardship.jpg",
    imageAlt: "Community members planting across an open field",
  },
] as const;

export const HELD_PARTICIPANT_STORIES = [
  { id: "finding-belonging", title: "Finding a Sense of Belonging" },
  { id: "learning-to-entrepreneurship", title: "From Learning to Entrepreneurship" },
] as const;

export const RESOURCES = {
  intro:
    "These resources are intended to support continued learning and connect visitors with Indigenous-led organizations, educational materials and cultural practitioners.",
  respectingKnowledge: [
    "Indigenous knowledge is rooted in the relationships, experiences and teachings of distinct Indigenous peoples and communities. Not all knowledge is intended for public access, reproduction or distribution.",
    "Indigenous Beginnings respects the authority of Indigenous communities and knowledge holders to determine how their knowledge is shared and used. Visitors are encouraged to honor cultural protocols, provide appropriate attribution and seek permission where necessary.",
  ],
} as const;

export const RESOURCE_CATEGORIES = [
  {
    id: "first-foods-medicines",
    title: "First Foods & Medicines",
    definition: "Approved educational readings and harvesting resources.",
    items: [] as ResourceItem[],
  },
  {
    id: "cultural-arts",
    title: "Cultural Arts",
    definition: "Weaving resources, publications and cultural arts organizations.",
    items: [] as ResourceItem[],
  },
  {
    id: "indigenous-knowledge-data-sovereignty",
    title: "Indigenous Knowledge & Data Sovereignty",
    definition:
      "Intellectual property, knowledge protection and Indigenous data governance resources.",
    items: [] as ResourceItem[],
  },
  {
    id: "community-organizations",
    title: "Community Organizations",
    definition: "Tribal programs and Indigenous-led nonprofits.",
    items: [] as ResourceItem[],
  },
  {
    id: "cultural-educators",
    title: "Cultural Educators",
    definition: "An opt-in directory of educators who consent to being listed.",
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

export const GET_INVOLVED = {
  support: [
    "Indigenous Beginnings provides free cultural learning opportunities with the support of donors, volunteers, cultural educators and community partners.",
    "Your support helps cover cultural educator honoraria, workshop supplies, gathering spaces, food and refreshments, and transportation and accessibility needs.",
  ],
  salmonCircle: [
    "The life cycle of salmon reminds us of the interconnectedness of life, the importance of returning to our roots and our responsibilities to future generations.",
    "Through the Salmon Circle, your contribution helps Indigenous Beginnings provide opportunities for learning, growth and connection within our communities. Every contribution, regardless of size, helps sustain this work.",
  ],
  volunteer: [
    "We welcome volunteers interested in supporting our gatherings and organizational activities.",
    "Volunteer opportunities include event coordination, administrative assistance, gathering setup and cleanup, outreach, graphic design and grant writing.",
  ],
  shareKnowledge: [
    "Are you a cultural practitioner or knowledge holder interested in teaching within your community?",
    "Indigenous Beginnings welcomes opportunities to collaborate with educators who are willing to share their knowledge in accordance with their community’s cultural protocols.",
  ],
  partner: [
    "We welcome partnerships with tribal communities, Indigenous-led organizations, schools, museums, restoration organizations and others whose work aligns with our mission.",
    "Contact us to discuss collaborative gatherings, educational programming and partnership opportunities.",
  ],
} as const;

export const CONTACT = {
  intro:
    "Interested in attending a gathering, collaborating on a project, sharing your knowledge or supporting Indigenous Beginnings? We’d like to hear from you.",
  stayConnected:
    "Sign up to receive announcements about upcoming gatherings and registration opportunities.",
} as const;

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
