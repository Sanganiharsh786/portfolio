// ============================================================================
// PROJECTS
// ----------------------------------------------------------------------------
// Everything below is real, verifiable work. No invented clients, users,
// revenue or results — if a metric isn't measured, it isn't claimed.
//
// FIELDS
//   featured   → renders as the large hero project at the top of Selected Work
//   draft      → NOT rendered anywhere. Scaffolding for you to fill in later.
//   images     → drop files in /public/screenshots and list the paths here.
//                An empty array falls back to a generated UI preview.
//
// Each published project also gets a case-study page at /projects/<id>.
// ============================================================================

export const projects = [
  {
    id: "spacerenta",
    title: "Spacerenta",
    tagline: "Short-stay, office and event space booking marketplace",
    category: "Marketplace / Booking Platform",
    year: "2024",
    featured: true,
    role: "Frontend Developer",
    url: "https://www.spacerenta.com/",
    liveDemo: "https://www.spacerenta.com/",
    github: "",
    images: [],
    accent: "sky",

    summary:
      "A marketplace where people discover and book spaces — short-stay homes, offices and event venues — through a search-and-filter experience built for people who don't know exactly what they're looking for yet.",

    problem:
      "Space rental spans three very different intents — someone booking a weekend stay, someone booking a meeting room, someone booking a wedding venue. One search interface had to serve all of them without burying any of them, and had to stay usable when a query returns hundreds of results.",

    solution:
      "A search-first marketplace UI: location, dates, guests and space type up front, then a progressive filter layer (price, property type, bedrooms, bathrooms, amenities, ratings) that narrows results without a full page reload or a lost scroll position.",

    contribution: [
      "Built the search and multi-facet filtering interface — location, date range, guest count, space type, price, bedrooms, bathrooms, amenities and ratings.",
      "Developed the reusable component library behind listings, filters, modals and form controls used across the platform.",
      "Implemented the property discovery and booking user flows, including the 'List Your Space' onboarding path.",
      "Integrated the frontend with backend REST APIs and handled loading, empty and error states explicitly for every data-backed view.",
      "Built responsive layouts so search, filtering and discovery stay workable from mobile through desktop.",
    ],

    keyFeatures: [
      "Multi-facet search across location, dates, guests and space type",
      "Progressive filtering by price, amenities, rooms and ratings",
      "Property discovery and booking flows",
      "List Your Space onboarding",
      "Authentication (login / signup)",
      "Fully responsive across mobile, tablet and desktop",
    ],

    technologies: ["React", "Next.js", "JavaScript", "Tailwind CSS", "REST APIs"],

    caseStudy: {
      challenge:
        "Space rental covers three very different intents — a weekend stay, a meeting room, a wedding venue. A single search surface had to serve all three without burying any of them, and had to stay fast and legible when a broad query returns hundreds of listings.",
      approach:
        "I led with the four decisions every visitor makes first — where, when, how many people, what kind of space — and treated everything else as a refinement layer. Filters narrow results in place rather than through a page reload, so users never lose their position while exploring. Components were designed to be composed rather than duplicated, since the same listing card and filter control appear in several contexts.",
      built: [
        "The search entry point: location, date range, guest count and space type selection.",
        "The filter system: price, property type, bedrooms, bathrooms, amenities and ratings, applied together rather than one at a time.",
        "Listing and discovery views with explicit loading, empty and error states.",
        "The List Your Space flow and the authentication screens.",
        "A reusable set of cards, modals, inputs and layout primitives shared across the platform.",
      ],
      myRole:
        "Frontend Developer. I built the search and filtering experience, the reusable component layer, the discovery and booking flows, and the API integration with its UI states — working against designs and backend contracts from the wider team.",
      outcome:
        "The platform is live at spacerenta.com with the search, filtering, discovery and listing flows in production use. No performance or conversion metrics are published for this project, so none are claimed here.",
    },
  },

  {
    id: "sanaldrone",
    title: "SanalDrone",
    tagline: "AI-powered real estate marketing platform",
    category: "SaaS / Real Estate Technology",
    year: "2024",
    featured: false,
    role: "Frontend Developer",
    url: "https://sanaldrone.com/",
    liveDemo: "https://sanaldrone.com/",
    github: "",
    images: [],
    accent: "violet",

    summary:
      "A SaaS platform that lets estate agents generate drone-style promotional videos and AI-written listing copy for a property — without a camera crew, a shoot day or any design skill.",

    problem:
      "Producing property marketing normally means booking a drone operator, a shoot and an editor. The platform replaces that with a generated workflow — but the workflow itself is genuinely complex (property data, media options, voice-over, subtitles, purchase, delivery) and the users are estate agents, not video editors.",

    solution:
      "A guided, step-by-step product flow that asks for one decision at a time and hides the machinery behind it, ending in a clear purchase and delivery path. Plus an AI property-research surface that drafts listing descriptions from location and parcel data.",

    contribution: [
      "Built the multi-step content-generation flow: property information input, real-estate type selection, customization, voice-over and subtitle options.",
      "Developed the AI property-research interface that generates listing descriptions from location and parcel information.",
      "Implemented the subscription and purchase surfaces alongside the conversion-focused marketing sections.",
      "Built reusable form, product and CTA components to keep the platform visually consistent as it grew.",
      "Integrated the frontend with backend services powering customization and content generation.",
      "Delivered responsive layouts across desktop, tablet and mobile for every step of the flow.",
    ],

    keyFeatures: [
      "AI-generated property promotional videos",
      "Step-by-step property input and customization",
      "Voice-over and subtitle options",
      "AI property research with listing-description generation",
      "Subscription and purchase flow",
      "Mobile-friendly across the full journey",
    ],

    technologies: ["React", "Next.js", "JavaScript", "Tailwind CSS", "REST APIs"],

    caseStudy: {
      challenge:
        "The product does something technically involved — generate marketing video from property data — for users who have no interest in how that works. The interface had to make a multi-stage generation pipeline feel like filling in a short form, while still exposing the customization options that make the output usable.",
      approach:
        "I broke the journey into discrete steps with one decision per screen, so the complexity is paced rather than presented all at once. Selection state persists across steps, options that don't apply to the chosen property type are never shown, and the purchase path stays visible so users always know what the flow leads to.",
      built: [
        "The step-by-step content-generation flow, from property information through to delivery.",
        "Real-estate type selection and the customization surface, including voice-over and subtitle options.",
        "The AI property-research tool that drafts listing descriptions from location and parcel data.",
        "Subscription, purchase and conversion-focused marketing sections.",
        "A shared set of form, product and CTA components used across the platform.",
      ],
      myRole:
        "Frontend Developer. I built the generation workflow, the property-research interface, the purchase and marketing surfaces, and the reusable component layer — integrating throughout with the backend services that do the generation.",
      outcome:
        "The platform is live at sanaldrone.com with the generation, research and purchase flows in production. No usage or business metrics are published for this project, so none are claimed here.",
    },
  },

  // ==========================================================================
  // DRAFTS — not rendered anywhere on the site.
  //
  // These are scaffolds for the projects you mentioned but that aren't yet
  // documented. Fill in every TODO, delete `draft: true`, and the project
  // appears in Selected Work with its own case-study page automatically.
  // Nothing here reaches the live site while `draft` is set — that's
  // deliberate, so no placeholder text can ever ship.
  // ==========================================================================
  {
    id: "government-platform",
    draft: true,
    title: "TODO — Government platform",
    tagline: "TODO — one line on what it does",
    category: "TODO — e.g. Government / Public Sector",
    year: "TODO",
    featured: false,
    role: "TODO",
    url: "",
    liveDemo: "",
    github: "",
    images: [],
    accent: "sky",
    summary: "TODO",
    problem: "TODO",
    solution: "TODO",
    contribution: [],
    keyFeatures: [],
    technologies: [],
    caseStudy: {
      challenge: "TODO",
      approach: "TODO",
      built: [],
      myRole: "TODO",
      outcome: "TODO — measurable outcomes only if they are real.",
    },
  },
  {
    id: "cloud-security-scanner",
    draft: true,
    title: "TODO — Cloud security scanner",
    tagline: "TODO — one line on what it does",
    category: "TODO — e.g. Cloud Security / DevTools",
    year: "TODO",
    featured: false,
    role: "TODO",
    url: "",
    liveDemo: "",
    github: "",
    images: [],
    accent: "violet",
    summary: "TODO",
    problem: "TODO",
    solution: "TODO",
    contribution: [],
    keyFeatures: [],
    technologies: [],
    caseStudy: {
      challenge: "TODO",
      approach: "TODO",
      built: [],
      myRole: "TODO",
      outcome: "TODO — measurable outcomes only if they are real.",
    },
  },
  {
    id: "trading-backtesting",
    draft: true,
    title: "TODO — Trading / backtesting app",
    tagline: "TODO — one line on what it does",
    category: "TODO — e.g. Fintech / Data Visualization",
    year: "TODO",
    featured: false,
    role: "TODO",
    url: "",
    liveDemo: "",
    github: "",
    images: [],
    accent: "sky",
    summary: "TODO",
    problem: "TODO",
    solution: "TODO",
    contribution: [],
    keyFeatures: [],
    technologies: [],
    caseStudy: {
      challenge: "TODO",
      approach: "TODO",
      built: [],
      myRole: "TODO",
      outcome: "TODO — measurable outcomes only if they are real.",
    },
  },
];

/** Everything that is allowed on the public site. */
export const publishedProjects = projects.filter((p) => !p.draft);

export const featuredProject =
  publishedProjects.find((p) => p.featured) || publishedProjects[0];

export const supportingProjects = publishedProjects.filter(
  (p) => p.id !== featuredProject?.id
);

export function getProjectById(id) {
  return publishedProjects.find((p) => p.id === id);
}
