// ============================================================================
// PROJECTS
// ----------------------------------------------------------------------------
// Everything below is real, verifiable work. No invented clients, users,
// revenue or results — if a metric isn't measured, it isn't claimed.
//
// FIELDS
//   featured   → renders as the large hero project at the top of Selected Work
//   images     → drop files in /public/screenshots and list the paths here.
//                An empty array falls back to a designed cover plate.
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
    url: "",
    liveDemo: "",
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

  {
    id: "supply-ontario",
    title: "Supply Ontario",
    tagline: "Enterprise procurement and vendor management platform for the Government of Ontario",
    category: "Enterprise / Government Platform",
    year: "2022–2024",
    featured: false,
    role: "Frontend Developer",
    url: "",
    liveDemo: "",
    github: "",
    images: [],
    accent: "sky",

    summary:
      "An enterprise procurement and vendor management platform built for the Government of Ontario, handling organization management, secure authentication, role-based permissions, procurement workflows and compliance across thousands of vendors and government administrators.",

    problem:
      "Government procurement involves strict approval processes, secure authentication, compliance requirements, multilingual support and complex vendor management workflows. All of this had to work at scale — thousands of vendors and administrators — while meeting accessibility and security standards.",

    solution:
      "A set of frontend applications covering organization management, user onboarding, role-based permissions, procurement workflows, document management and multilingual content, secured with Azure Active Directory authentication via MSAL. The system emphasized accessibility, security and maintainability throughout.",

    contribution: [
      "Worked on multiple frontend applications spanning organization management, user onboarding and role-based permissions.",
      "Built procurement workflows and document management interfaces for vendor onboarding, approvals and compliance tracking.",
      "Integrated Azure Active Directory authentication using MSAL for secure sign-in and role-based access.",
      "Implemented multilingual content support to serve both English and French users.",
      "Developed accessible, maintainable UI components that scaled across thousands of vendors and government administrators.",
    ],

    keyFeatures: [
      "Organization management and user onboarding",
      "Role-based permissions and access control",
      "Procurement and approval workflows",
      "Document management and compliance tracking",
      "Azure Active Directory authentication (MSAL)",
      "Multilingual (English / French) content support",
      "Accessibility-first, secure and maintainable UI",
    ],

    technologies: ["Next.js", "React", "TypeScript", "Azure", "MSAL", "Contentful"],

    caseStudy: {
      challenge:
        "Government procurement carries strict approval processes, compliance requirements, secure authentication and multilingual obligations — all at a scale of thousands of vendors and administrators. The frontend had to stay accessible, secure and maintainable while supporting genuinely complex vendor management workflows.",
      approach:
        "I worked across multiple frontend applications, treating security, accessibility and maintainability as first-class requirements rather than afterthoughts. Authentication was handled through Azure Active Directory via MSAL, content was managed for multiple languages, and workflows were broken down so procurement, onboarding and approvals each stayed legible.",
      built: [
        "Organization management and user onboarding interfaces.",
        "Role-based permission and access-control surfaces.",
        "Procurement workflows, approvals and document management views.",
        "Azure AD authentication integration using MSAL.",
        "Multilingual content support across the applications.",
      ],
      myRole:
        "Frontend Developer. I built and maintained multiple frontend applications covering organization management, onboarding, permissions, procurement workflows, document management, multilingual content and Azure authentication — with a focus on accessibility, security and maintainability.",
      outcome:
        "The platform modernized government procurement by providing secure digital processes for vendor onboarding, approvals, document management and compliance tracking. As a government platform, no public usage or business metrics are claimed here.",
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
