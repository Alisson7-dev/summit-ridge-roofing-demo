export const PHONE = "(303) 555-0147";
export const services = [
  {
    slug: "roof-replacement",
    name: "Roof Replacement",
    image:
      "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=1200&q=82",
    description:
      "Durable, weather-ready roofing systems installed with careful preparation and clean workmanship.",
    signs: [
      "Curling, brittle, or missing shingles",
      "A roof approaching 20 years old",
      "Recurring leaks or widespread granule loss",
    ],
    benefits: [
      "Stronger year-round protection",
      "Improved curb appeal and efficiency",
      "10-year workmanship warranty",
    ],
  },
  {
    slug: "roof-repair",
    name: "Roof Repair",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=82",
    description:
      "Targeted repairs that stop leaks, restore flashing, and extend the useful life of your roof.",
    signs: [
      "Ceiling stains or active drips",
      "Loose flashing around vents",
      "Missing or wind-lifted shingles",
    ],
    benefits: [
      "Fast diagnosis",
      "Honest repair-first recommendations",
      "Photo documentation",
    ],
  },
  {
    slug: "storm-damage",
    name: "Storm Damage Restoration",
    image:
      "https://images.unsplash.com/photo-1601524909162-ae8725290836?auto=format&fit=crop&w=1200&q=82",
    description:
      "Clear guidance after hail and wind, from inspection and documentation through a complete restoration.",
    signs: [
      "Dented vents and gutters",
      "Bruised or fractured shingles",
      "Debris impacts and lifted edges",
    ],
    benefits: [
      "Detailed damage report",
      "Insurance-ready documentation",
      "Emergency weatherproofing",
    ],
  },
  {
    slug: "roof-inspection",
    name: "Roof Inspection",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=82",
    description:
      "A practical, no-pressure assessment with photos and clear priorities for repair or maintenance.",
    signs: [
      "After a severe storm",
      "Before buying or selling",
      "When roof history is unclear",
    ],
    benefits: [
      "Free homeowner inspections",
      "Straightforward findings",
      "No unnecessary upselling",
    ],
  },
  {
    slug: "commercial-roofing",
    name: "Commercial Roofing",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=82",
    description:
      "Low-slope roofing, repairs, and maintenance planned around your building and operations.",
    signs: [
      "Ponding water",
      "Open seams or membrane damage",
      "Persistent interior leaks",
    ],
    benefits: [
      "Minimal operational disruption",
      "Preventive maintenance plans",
      "Durable membrane systems",
    ],
  },
  {
    slug: "gutters",
    name: "Gutter Installation",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=82",
    description:
      "Properly sized seamless gutters that move Colorado rain and snowmelt safely away from your home.",
    signs: [
      "Overflow during storms",
      "Sagging or separated sections",
      "Water pooling near the foundation",
    ],
    benefits: [
      "Custom-fit seamless runs",
      "Better drainage",
      "Coordinated roofline finish",
    ],
  },
];

export const projects = [
  [
    "Lakewood Craftsman Renewal",
    "Lakewood",
    "Residential",
    "Roof Replacement",
    "Class 4 asphalt shingles",
    "A hail-worn roof replaced with impact-resistant architectural shingles.",
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Cherry Creek Flat Roof",
    "Denver",
    "Commercial",
    "Commercial Roofing",
    "TPO membrane",
    "A complete membrane replacement completed around tenant operating hours.",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Arvada Hail Recovery",
    "Arvada",
    "Storm Damage",
    "Storm Restoration",
    "Impact-rated shingles",
    "Documented hail impacts and restored the entire roofing system.",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Aurora Leak Repair",
    "Aurora",
    "Repairs",
    "Roof Repair",
    "Asphalt shingles",
    "Rebuilt failed chimney flashing and repaired the surrounding deck.",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Littleton Ranch Upgrade",
    "Littleton",
    "Residential",
    "Roof Replacement",
    "Standing-seam metal",
    "A low-maintenance metal roof tailored to the home's clean profile.",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Westminster Wind Repair",
    "Westminster",
    "Storm Damage",
    "Emergency Repair",
    "Architectural shingles",
    "Secured wind-lifted sections and matched replacement shingles.",
    "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Centennial Office Maintenance",
    "Centennial",
    "Commercial",
    "Roof Maintenance",
    "EPDM membrane",
    "Sealed penetrations and improved drainage before winter.",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=80",
  ],
  [
    "Highlands Ranch Refresh",
    "Highlands Ranch",
    "Residential",
    "Roof & Gutters",
    "Composite shingles",
    "A coordinated roof and seamless gutter upgrade in charcoal gray.",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1100&q=80",
  ],
].map(
  ([title, location, category, service, material, description, image], id) => ({
    id,
    title,
    location,
    category,
    service,
    material,
    description,
    image,
  }),
);

export const faqs = [
  [
    "Are roof inspections really free?",
    "Yes. Homeowners in our service area receive a visual roof and exterior inspection, photo findings, and a straightforward recommendation at no charge.",
  ],
  [
    "How long does a roof replacement take?",
    "Most residential replacements are completed in one to three days. Size, material, decking repairs, and weather can affect the schedule.",
  ],
  [
    "Can you help with an insurance claim?",
    "We document storm-related damage and provide a detailed scope. We can meet your adjuster on site, while you remain in control of your claim.",
  ],
  [
    "What warranties do you provide?",
    "Eligible replacements include our 10-year workmanship warranty plus the material manufacturer's warranty. We explain both before work begins.",
  ],
  [
    "Which roofing materials work best in Colorado?",
    "Impact-rated architectural shingles are a practical choice for many homes. Metal and specialty systems can also perform well depending on budget, pitch, and design.",
  ],
  [
    "Do you offer emergency repairs?",
    "Yes. Our 24/7 emergency response prioritizes active leaks, wind damage, and temporary weatherproofing to limit further interior damage.",
  ],
];

export const areas = [
  "Denver",
  "Aurora",
  "Lakewood",
  "Arvada",
  "Westminster",
  "Littleton",
  "Centennial",
  "Highlands Ranch",
];

export const trustItems = [
  "Licensed & Insured",
  "Free Inspections",
  "10-Year Workmanship Warranty",
  "Local Colorado Team",
];

export const statistics = [
  { value: "15+", label: "Years of Experience" },
  { value: "1,200+", label: "Roofs Completed" },
  { value: "4.9/5", label: "Customer Rating" },
  { value: "24/7", label: "Emergency Response" },
];

export const reasons = [
  "Colorado weather expertise",
  "Licensed & insured crews",
  "Honest photo inspections",
  "Premium material options",
  "Clear project communication",
  "10-year workmanship warranty",
];

export const homeProcessSteps = [
  {
    title: "Schedule Your Free Inspection",
    description:
      "Choose a convenient time. We inspect the roof, flashing, vents, and drainage.",
  },
  {
    title: "Receive a Clear Estimate",
    description:
      "You receive photos, recommendations, and a written scope with no hidden surprises.",
  },
  {
    title: "Approve Materials and Timeline",
    description:
      "We confirm colors, product details, delivery, and a weather-aware schedule.",
  },
  {
    title: "We Complete and Inspect the Work",
    description:
      "Our crew protects the property, completes the work, cleans up, and walks it with you.",
  },
];

export const serviceProcessSteps = [
  {
    title: "Inspect & document",
    description:
      "We assess the entire roof system and share clear photo findings.",
  },
  {
    title: "Review options",
    description:
      "You receive practical options with transparent scope and pricing.",
  },
  {
    title: "Plan the work",
    description:
      "We confirm materials, access, protection, and the project schedule.",
  },
  {
    title: "Complete & verify",
    description:
      "Our crew completes the work, cleans up, and performs a final quality check.",
  },
];

export const testimonials = [
  {
    name: "Megan R.",
    location: "Lakewood",
    service: "Roof Replacement",
    quote:
      "They explained what the hail had actually damaged, showed us the photos, and never pressured us. The crew was organized and our yard was spotless afterward.",
  },
  {
    name: "Carlos T.",
    location: "Aurora",
    service: "Roof Repair",
    quote:
      "A persistent leak was traced to the flashing, not the whole roof. The repair was clear, fairly priced, and held through the next snow.",
  },
  {
    name: "Dana & Eric W.",
    location: "Littleton",
    service: "Storm Restoration",
    quote:
      "Communication was consistent from the inspection through cleanup. We always knew who was coming and what happened next.",
  },
];

export const projectCategories = [
  "All",
  "Residential",
  "Commercial",
  "Repairs",
  "Storm Damage",
];

export const teamMembers = [
  {
    name: "Marcus Reed",
    role: "Founder & General Manager",
    bio: "20 years in residential and commercial roofing.",
  },
  {
    name: "Elena Torres",
    role: "Operations Manager",
    bio: "Coordinates crews, schedules, and homeowner communication.",
  },
  {
    name: "Dylan Brooks",
    role: "Lead Inspector",
    bio: "Focused on clear documentation and repair-first recommendations.",
  },
];
