// ============================================================================
// PROJECTS DATA — REAL PROJECTS
// ----------------------------------------------------------------------------
// These are real projects. Do NOT label them as example/placeholder.
//
// TO ADD SCREENSHOTS:
//   Drop images into /public (e.g. /public/screenshots/spacerenta-1.png) and
//   list them in the `images` array below. An empty array shows a labeled
//   placeholder marked "[TO ADD]".
//
// Each project renders as a card on the home page and gets its own case-study
// page at /projects/<id>.
// ============================================================================

export const projects = [
  {
    id: "spacerenta",
    title: "Spacerenta — Short-Stay, Office & Event Space Booking Platform",
    category: "Marketplace / Booking Platform",
    isExample: false,
    url: "https://www.spacerenta.com/",
    description:
      "Spacerenta is an online marketplace for discovering and booking different types of spaces, including short-stay homes, offices, and event spaces. The platform provides users with a search-driven experience where they can select a location, dates, number of guests, and space type, then refine results using filters such as price, property type, bedrooms, bathrooms, amenities, and ratings.",
    role: "Frontend Developer",
    highlight: "Search, filtering, and booking-driven marketplace UI.",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "REST API Integration",
    ],
    contribution: [
      "Developed responsive and user-friendly frontend interfaces.",
      "Implemented search and filtering experiences for different types of spaces.",
      "Built reusable UI components for the application.",
      "Implemented location, date, guest, and property-type selection interfaces.",
      "Worked on responsive layouts across desktop, tablet, and mobile devices.",
      "Integrated frontend interfaces with backend APIs.",
      "Implemented different UI states such as loading, empty, and error states.",
      "Worked on property discovery and booking-related user flows.",
      "Improved UI consistency and usability across different sections of the platform.",
    ],
    // Live project link → shows the "Live Demo" button. Leave "" to hide.
    liveDemo: "https://www.spacerenta.com/",
    github: "", // hidden until a repo link is added
    // Add real screenshot paths here, e.g. "/screenshots/spacerenta-1.png"
    images: [],
    caseStudy: {
      overview:
        "Spacerenta is an online marketplace for discovering and booking different types of spaces — short-stay homes, offices, and event spaces. Users start from a search (location, dates, guests, space type) and refine results with filters like price, property type, bedrooms, bathrooms, amenities, and ratings.",
      myRole:
        "As Frontend Developer, I worked on the responsive frontend interfaces, the search and filtering experiences, reusable UI components, and the property discovery and booking-related user flows.",
      technology: [
        "React.js",
        "Next.js",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "REST API Integration",
      ],
      keyFeatures: [
        "Space search",
        "Location selection",
        "Date selection",
        "Guest selection",
        "Price filtering",
        "Property / space type filtering",
        "Bedrooms and bathrooms filters",
        "Amenities",
        "Ratings",
        "List Your Space flow",
        "Login and signup",
        "Property discovery",
        "Responsive design",
      ],
      challenge:
        "Build a user-friendly marketplace experience where users can easily discover different types of spaces and narrow down their search based on their specific requirements.",
      solution:
        "I worked on creating a responsive and intuitive frontend experience with reusable components, search controls, filtering options, and clear UI states to make the space-discovery process easier for users.",
      responsiveDesign:
        "Worked on responsive layouts across desktop, tablet, and mobile devices so the search, filtering, and discovery experience stays usable on every screen size.",
      apiIntegration:
        "Integrated the frontend interfaces with backend APIs and implemented different UI states such as loading, empty, and error states.",
      whatILearned:
        "This project helped me strengthen my experience with complex search interfaces, filtering systems, responsive UI development, reusable components, and real-world API-driven applications.",
    },
  },
  {
    id: "sanaldrone",
    title: "SanalDrone — AI-Powered Real Estate Marketing Platform",
    category: "SaaS / Real Estate Technology",
    isExample: false,
    url: "https://sanaldrone.com/",
    description:
      "SanalDrone is a real-estate marketing platform that helps users create AI-powered promotional content for properties without requiring traditional drone filming or on-site production. Users can provide property information and generate promotional videos and other marketing content, with workflows for customization, purchasing, and delivery. The platform also provides an AI-powered property research tool that can generate listing descriptions using location and parcel information.",
    role: "Frontend Developer",
    highlight: "AI content-generation workflows and product-focused SaaS UI.",
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "REST API Integration",
    ],
    contribution: [
      "Developed responsive frontend interfaces for the real-estate marketing platform.",
      "Built interactive property and product-selection experiences.",
      "Implemented responsive sections for different real-estate use cases.",
      "Worked on user flows for creating promotional content.",
      "Implemented UI components for customization and content generation workflows.",
      "Integrated frontend interfaces with backend services.",
      "Worked on responsive layouts for desktop, tablet, and mobile.",
      "Implemented reusable components to maintain consistency across the platform.",
      "Worked on CTA, form, product, and content-generation interfaces.",
    ],
    liveDemo: "https://sanaldrone.com/",
    github: "",
    images: [],
    caseStudy: {
      overview:
        "SanalDrone is a real-estate marketing platform that helps users create AI-powered promotional content for properties — without traditional drone filming or on-site production. Users provide property information and generate promotional videos and other marketing content, with workflows for customization, purchasing, and delivery. It also offers an AI-powered property research tool that can generate listing descriptions using location and parcel information.",
      myRole:
        "As Frontend Developer, I worked on the responsive frontend interfaces, the property and product-selection experiences, the content-generation workflows, and the CTA, form, and product interfaces across the platform.",
      technology: [
        "React.js",
        "Next.js",
        "JavaScript",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
        "REST API Integration",
      ],
      keyFeatures: [
        "AI-powered real-estate promotional content",
        "Virtual / drone-style property videos",
        "Property information input",
        "Real-estate type selection",
        "Customization options",
        "Voice-over and subtitle options",
        "Property marketing content",
        "AI-powered property research",
        "Listing description generation",
        "Monthly subscription / purchase flow",
        "Responsive design",
        "Mobile-friendly experience",
      ],
      challenge:
        "The platform needed to present a relatively complex property-marketing workflow in a simple way so that real-estate professionals could create promotional content without requiring technical or design expertise.",
      solution:
        "I worked on building a clean, responsive frontend experience that guides users through property selection, customization, content creation, and conversion-focused actions.",
      responsiveDesign:
        "Worked on responsive layouts for desktop, tablet, and mobile, implementing responsive sections for different real-estate use cases and a mobile-friendly experience.",
      apiIntegration:
        "Integrated the frontend interfaces with backend services to power the customization and content-generation workflows.",
      whatILearned:
        "This project gave me experience working on product-focused interfaces, complex user journeys, responsive design, API-driven workflows, and interfaces designed around a real business use case.",
    },
  },
];

export function getProjectById(id) {
  return projects.find((p) => p.id === id);
}
