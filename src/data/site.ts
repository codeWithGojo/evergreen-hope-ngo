/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit everything here.
 *  Organisation name, statistics, campaigns, images and contact
 *  details all live in this file. Figures marked `sample` are
 *  demonstration data and must be replaced with verified data.
 * ─────────────────────────────────────────────────────────────
 */

/** Unsplash helper — returns a sized, compressed photo URL. */
export const img = (id: string, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const org = {
  name: "Evergreen Hope",
  legalName: "Evergreen Hope Foundation",
  short: "Clean water, nourishing food and quality education for communities that are ready to thrive.",
  // Contact placeholders — replace before launch
  email: "hello@your-organisation.org",
  phone: "+234 000 000 0000",
  address: "Office address placeholder, Lagos, Nigeria",
};

export const credit = {
  text: "Designed & Developed by Imegu Favour — Dev Boyz",
  url: "https://imegu.world",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Gallery", href: "#gallery" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
];

export const photos = {
  heroMain: "photo-1543689604-6fe8dbcd1f59", // boy smiling, surrounded by children
  heroCircle: "photo-1547496614-d145e2fa88ed", // three boys smiling
  heroWide: "photo-1520254553641-2eed4cf2ef26", // six children standing outdoors
  about: "photo-1524582046670-ba4dbe52ede2", // smiling boy portrait
  donate: "photo-1617056239820-8ce90ba48193", // boy portrait
  volunteerBg: "photo-1642420290986-c7a55bab708f", // group of children
};

export const stats = [
  { value: 120, suffix: "+", label: "Communities supported", icon: "map" },
  { value: 2500, suffix: "+", label: "Families reached", icon: "home" },
  { value: 800, suffix: "+", label: "Children empowered", icon: "book" },
  { value: 45, suffix: "", label: "Projects completed", icon: "check" },
] as const;

export const principles = [
  {
    icon: "shield",
    title: "Transparent and accountable",
    text: "Every programme publishes what it spent, what it delivered and what it learned.",
  },
  {
    icon: "users",
    title: "Community-driven projects",
    text: "Local leaders decide priorities. We fund, equip and step back.",
  },
  {
    icon: "sprout",
    title: "Sustainable impact",
    text: "We build things communities can maintain long after we leave.",
  },
] as const;

export const problems = [
  {
    icon: "droplet",
    title: "Access to clean water",
    text: "Families walk long distances for water that is often unsafe, losing hours that could be spent at school or work.",
    image: "photo-1543181077-099f32f30a1c",
    alt: "People walking along a dusty road carrying water containers",
  },
  {
    icon: "wheat",
    title: "Food insecurity",
    text: "Uncertain harvests and rising prices leave parents choosing which meals their children can skip.",
    image: "photo-1509099342178-e323b1717dba",
    alt: "A mother carrying her toddler on her back while planting a field",
  },
  {
    icon: "school",
    title: "Limited access to education",
    text: "Crowded classrooms, missing materials and long journeys keep too many children from learning.",
    image: "photo-1549380883-4dd936bbc0fa",
    alt: "An empty classroom with wooden desks facing a chalkboard",
  },
] as const;

export type Detail = {
  image: string;
  alt: string;
  category: string;
  title: string;
  body: string[];
  meta?: { label: string; value: string }[];
  sample?: boolean;
};

export const impact: (Detail & { indicator: string; text: string; icon: string })[] = [
  {
    icon: "droplet",
    category: "Clean water",
    title: "Clean Water Projects",
    text: "Boreholes, rainwater tanks and repair training so water stays safe and close to home.",
    indicator: "120+ wells installed",
    image: "photo-1660015154403-0fd84e5d810d",
    alt: "A villager pouring clean water into a container while others gather",
    body: [
      "Each water point is chosen with the community and handed over to a locally elected water committee.",
      "Committee members are trained in basic repairs and keep a small maintenance fund, so a broken pump is fixed in days, not months.",
    ],
    meta: [
      { label: "Model", value: "Community-owned" },
      { label: "Maintenance", value: "Local committees" },
    ],
    sample: true,
  },
  {
    icon: "wheat",
    category: "Food security",
    title: "Food Security Programs",
    text: "Emergency food packs today, seeds and training for stronger harvests tomorrow.",
    indicator: "10,000+ meals served",
    image: "photo-1694286068611-d0c24cbc2cd5",
    alt: "Community members holding plates of freshly served food",
    body: [
      "In lean seasons we distribute balanced food packages through trusted local partners.",
      "Alongside relief, farmer groups receive drought-tolerant seeds and practical training to grow more on the land they already have.",
    ],
    meta: [
      { label: "Approach", value: "Relief + resilience" },
      { label: "Partners", value: "Local farmer groups" },
    ],
    sample: true,
  },
  {
    icon: "book",
    category: "Education",
    title: "Education for All",
    text: "School kits, trained teachers and safer classrooms that keep children learning.",
    indicator: "800+ children equipped",
    image: "photo-1770843093640-c44ae557928b",
    alt: "Children seated in a bright classroom with numbers on the wall",
    body: [
      "We equip children with learning materials and support teachers with training and classroom resources.",
      "Where schools are far away, we work with parents to organise safe group travel and after-school study circles.",
    ],
    meta: [
      { label: "Focus", value: "Primary learners" },
      { label: "Support", value: "Kits, teachers, safety" },
    ],
    sample: true,
  },
];

export const donationAmounts = [10, 25, 50] as const;

/** Illustrative only — not verified cost data. */
export const amountImpact: Record<number, string> = {
  10: "could help provide a week of school meals for one child",
  25: "could help supply a full school kit for one learner",
  50: "could help a family access safe water for months",
};

export const volunteerInterests = [
  "Teaching & tutoring",
  "Food distribution",
  "Clean water projects",
  "Fundraising & events",
  "Media & storytelling",
];

/** SAMPLE stories — fictional people. Replace with real, consented testimonials. */
export const testimonials = [
  {
    quote:
      "The food programme came at the right time. My family now eats properly every day, and my children are growing strong.",
    name: "Samuel N.",
    role: "Parent · sample story",
  },
  {
    quote:
      "Since the new borehole opened, my daughters get to school on time instead of queuing for water every morning.",
    name: "Amina O.",
    role: "Community member · sample story",
  },
  {
    quote:
      "With the school support programme I became the first in my family to finish secondary school. Now I want to become a nurse.",
    name: "Grace M.",
    role: "Student · sample story",
  },
  {
    quote:
      "The water committee training gave us confidence. When the pump stopped, we fixed it ourselves in two days.",
    name: "Joseph K.",
    role: "Water committee member · sample story",
  },
];

export type Campaign = Detail & {
  date: string;
  location: string;
  raised: number;
  goal: number;
  volunteers: number;
  interest: string;
  status: "Open" | "Upcoming";
  /** ISO date the campaign closes — drives the "closes in N days" urgency label */
  closes: string;
  text: string;
};

/** SAMPLE campaigns — edit freely. */
export const campaigns: Campaign[] = [
  {
    category: "Clean water",
    title: "Clean Water Initiative",
    text: "Install a new borehole and train a local water committee to keep it running.",
    image: "photo-1612139776934-02378cdb1ccd",
    alt: "Children and adults standing together in shallow water",
    date: "Feb 2027",
    location: "Northern region",
    raised: 18400,
    goal: 30000,
    volunteers: 20,
    interest: "Clean water projects",
    status: "Open",
    closes: "2027-01-15",
    body: [
      "This campaign funds drilling, a hand pump and a covered storage tank for a village that currently relies on an open stream.",
      "Volunteers help with community mapping, hygiene workshops and committee training.",
    ],
    sample: true,
  },
  {
    category: "Food relief",
    title: "Hunger Relief Drive",
    text: "Pack and deliver nutritious food parcels to families facing the lean season.",
    image: "photo-1593113616828-6f22bca04804",
    alt: "Volunteers in blue shirts packing food into bags",
    date: "Mar 2027",
    location: "Lagos & Ogun",
    raised: 9600,
    goal: 15000,
    volunteers: 40,
    interest: "Food distribution",
    status: "Open",
    closes: "2026-12-31",
    body: [
      "Each parcel covers staple grains, legumes, oil and fortified flour for a family of five for two weeks.",
      "Volunteers are needed for packing days, delivery routes and registration desks.",
    ],
    sample: true,
  },
  {
    category: "Education",
    title: "Back-to-School Support",
    text: "Backpacks, notebooks and uniforms so every child starts the term ready to learn.",
    image: "photo-1632215861513-130b66fe97f4",
    alt: "A teacher standing in front of a group of schoolchildren",
    date: "Aug 2027",
    location: "Rural schools",
    raised: 4200,
    goal: 12000,
    volunteers: 25,
    interest: "Teaching & tutoring",
    status: "Upcoming",
    closes: "2027-03-01",
    body: [
      "Kits are assembled with local suppliers to support the local economy.",
      "Volunteers can join distribution days or run reading sessions during the first weeks of term.",
    ],
    sample: true,
  },
];

export type Story = Detail & { date: string; excerpt: string };

/** SAMPLE editorial content. */
export const stories: Story[] = [
  {
    category: "Agriculture",
    date: "Nov 28, 2026",
    title: "Seeds of Hope: Growing Food in Dry Lands",
    excerpt: "How a farmer group is turning a short rainy season into a reliable harvest.",
    image: "photo-1741874299706-2b8e16839aaa",
    alt: "A farmer tending green crops in a field",
    body: [
      "When the rains shortened, the farmer group changed what they planted and when. With drought-tolerant seed and simple water-harvesting trenches, the first harvest exceeded their expectations.",
      "This is a sample story written for the demo. Replace it with reporting from your own programmes.",
    ],
    sample: true,
  },
  {
    category: "Education",
    date: "Nov 12, 2026",
    title: "From Street to School: A Child's Journey",
    excerpt: "A teacher reflects on the term that changed everything for one of her pupils.",
    image: "photo-1744809482817-9a9d4fc280af",
    alt: "A teacher instructing students in a classroom",
    body: [
      "Small, consistent support — a uniform, a meal, a teacher who noticed — can change the course of a child's education.",
      "This is a sample story written for the demo. Replace it with reporting from your own programmes.",
    ],
    sample: true,
  },
  {
    category: "Community",
    date: "Oct 30, 2026",
    title: "Clean Water, Healthy Future",
    excerpt: "Inside the volunteer days that bring a community water point to life.",
    image: "photo-1783028104792-8506735c0383",
    alt: "Volunteers organising supplies under a blue tent outdoors",
    body: [
      "Behind every water point are dozens of hours of planning, digging, training and celebration.",
      "This is a sample story written for the demo. Replace it with reporting from your own programmes.",
    ],
    sample: true,
  },
];

export const footerLinks = {
  Organisation: navLinks,
  Resources: [
    { label: "Make a donation", href: "#donate" },
    { label: "Volunteer", href: "#volunteer" },
    { label: "Campaigns", href: "#campaigns" },
    { label: "Meet the team", href: "#team" },
    { label: "Newsletter", href: "#newsletter" },
  ],
};

export const socials = [
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "X", href: "https://x.com", icon: "x" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
] as const;

/** Project gallery — "Our work in pictures". SAMPLE captions; replace with real project photos. */
export type GalleryItem = { id: string; category: "Water" | "Food" | "Education" | "Community"; title: string; place: string; alt: string; tall?: boolean };

export const galleryCategories = ["All", "Water", "Food", "Education", "Community"] as const;

export const gallery: GalleryItem[] = [
  { id: "photo-1543181077-099f32f30a1c", category: "Water", title: "The long walk for water", place: "Northern region", alt: "People walking along a road carrying water containers", tall: true },
  { id: "photo-1660015154403-0fd84e5d810d", category: "Water", title: "First water from the new pump", place: "Rural community", alt: "A villager pouring water into a container while others watch" },
  { id: "photo-1593113616828-6f22bca04804", category: "Food", title: "Packing day with volunteers", place: "Lagos", alt: "Volunteers in blue shirts packing food into bags" },
  { id: "photo-1770843093640-c44ae557928b", category: "Education", title: "A classroom ready to learn", place: "Partner school", alt: "Children seated in a bright classroom", tall: true },
  { id: "photo-1509099381441-ea3c0cf98b94", category: "Food", title: "Planting for the next harvest", place: "Farmer group", alt: "A woman planting crops during the day" },
  { id: "photo-1560220604-1985ebfe28b1", category: "Community", title: "Our volunteer crew", place: "Community day", alt: "Three men wearing yellow volunteer shirts" },
  { id: "photo-1744809495173-217ca4faa8bc", category: "Education", title: "Focus in maths class", place: "Partner school", alt: "A student carefully drawing lines with a ruler" },
  { id: "photo-1694286068611-d0c24cbc2cd5", category: "Food", title: "A shared community meal", place: "Food programme", alt: "People holding plates of freshly served food", tall: true },
  { id: "photo-1783028104792-8506735c0383", category: "Community", title: "Setting up the supply tent", place: "Outreach day", alt: "Volunteers organising items under a blue tent outdoors" },
  { id: "photo-1666281269793-da06484657e8", category: "Education", title: "Adult literacy circle", place: "Women's group", alt: "A group of women holding books" },
  { id: "photo-1612139776934-02378cdb1ccd", category: "Water", title: "Life by the river", place: "River community", alt: "Children and adults standing together in shallow water" },
  { id: "photo-1599059813005-11265ba4b4ce", category: "Community", title: "Sorting donated goods", place: "Warehouse", alt: "Volunteers sorting canned food donations" },
];

/** SAMPLE team — placeholder people and roles. Replace with the real team (and photos) before launch. */
export type TeamMember = { name: string; role: string; bio: string; initials: string; tone: 0 | 1 | 2 | 3 };
export const team: TeamMember[] = [
  { name: "Ada Okafor", role: "Executive Director", bio: "Leads strategy and keeps every programme accountable to the communities it serves.", initials: "AO", tone: 0 },
  { name: "Tunde Bello", role: "Water Programmes Lead", bio: "Civil engineer who has mapped, drilled and handed over water points across the region.", initials: "TB", tone: 1 },
  { name: "Ngozi Eze", role: "Education Coordinator", bio: "Former teacher who designs the school-kit and reading-circle programmes.", initials: "NE", tone: 2 },
  { name: "Musa Garba", role: "Food Security Lead", bio: "Works with farmer groups on seed, storage and lean-season relief.", initials: "MG", tone: 3 },
  { name: "Chioma Nwosu", role: "Volunteer Manager", bio: "Recruits, trains and looks after every volunteer from first day to last.", initials: "CN", tone: 1 },
];
