// ============================================================================
// SITE CONFIG — Edit your personal information here.
// Anything wrapped in [PLACEHOLDER] or left as "#" should be replaced with
// your real links/values before publishing.
// ============================================================================

export const site = {
  name: "Sangani Harsh Jaysukhbhai",
  shortName: "Sangani Harsh",
  title: "Frontend Web Developer",
  experience: "2.5+ Years Experience",
  location: "Ahmedabad, Nikol, Gujarat, India",
  locationShort: "Ahmedabad, India",
  company: "ThinkNovus Private Limited",
  email: "sanganihrash786@gmail.com",

  // --- Social / profile links -------------------------------------------------
  // Replace "#" with your real URLs. Buttons pointing at "#" are still shown,
  // but update them so they don't lead to a dead link.
  socials: {
    github: "https://github.com/sanganiharsh786",
    linkedin: "#", // [ADD LINKEDIN LINK]
    upwork: "#", // [ADD UPWORK LINK]
    email: "mailto:sanganihrash786@gmail.com",
  },

  // Shown in the hero + about
  tagline:
    "I build fast, SEO-friendly web applications with Next.js — using SSR, SSG & ISR, smart caching, and clean component architecture to ship products that load fast and scale well.",

  bio: [
    "I'm a Frontend Web Developer with 2.5 years of experience building modern, high-performance web applications. I specialize in the Next.js App Router — choosing the right rendering strategy (SSR, SSG, ISR, or client-side) for each page, and using Server Components, data caching, and revalidation to keep apps fast and SEO-friendly.",
    "Beyond writing UI, I care about the details that clients feel: Core Web Vitals, accessible and responsive interfaces, reusable component systems documented in Storybook, and clean API integration with proper loading, error, and empty states. My goal is simple — ship reliable, production-ready products that are fast for users and easy for teams to maintain.",
  ],
};

// ============================================================================
// SKILLS — grouped exactly as provided. Add/remove items freely.
// ============================================================================
export const skillGroups = [
  {
    title: "Core Frontend",
    items: ["React.js", "Next.js (App Router)", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Next.js & Rendering",
    items: [
      "Server-Side Rendering (SSR)",
      "Static Generation (SSG)",
      "Incremental Static Regeneration (ISR)",
      "React Server Components",
      "Route Handlers & API Routes",
      "Dynamic & Nested Routing",
    ],
  },
  {
    title: "Performance & Caching",
    items: [
      "Data Caching & Revalidation",
      "Core Web Vitals (LCP, CLS, INP)",
      "Image & Font Optimization",
      "Code Splitting & Lazy Loading",
      "Bundle Size Optimization",
      "SEO & Metadata API",
    ],
  },
  {
    title: "UI & Styling",
    items: ["Tailwind CSS", "Responsive Design", "Reusable Component Systems", "Storybook", "Figma to Code", "Accessibility (a11y)"],
  },
  {
    title: "State & Data",
    items: ["React Query / TanStack Query", "Context API", "Redux Toolkit", "REST API Integration", "Form Handling & Validation"],
  },
  {
    title: "Tooling & Workflow",
    items: ["Git & GitHub", "Vercel Deployment", "CI/CD Basics", "npm / package management", "ESLint & Prettier", "DocuSign Integration"],
  },
  {
    title: "AI-Assisted Development",
    items: [
      "Claude",
      "Cursor",
      "Kiro",
      "GitHub Copilot",
      "Prompt Engineering",
      "Spec-Driven Development",
      "AI Code Review",
      "Faster, Reliable Delivery",
    ],
  },
];

// ============================================================================
// EXPERIENCE
// ============================================================================
export const experience = {
  company: "ThinkNovus Private Limited",
  position: "Frontend Web Developer",
  duration: "2.5 Years",
  description:
    "Building modern, high-performance web applications with Next.js and React — choosing the right rendering strategy per page, optimizing performance, and shipping reusable, well-tested UI for production.",
  // Draft bullets — easy to replace with your real responsibilities/achievements.
  bullets: [
    "Built production apps with the Next.js App Router using SSR, SSG, and ISR where appropriate",
    "Improved page load times and Core Web Vitals through caching, code splitting, and image optimization",
    "Developed reusable, accessible React component systems documented in Storybook",
    "Integrated REST APIs with data caching, revalidation, and robust loading/error/empty states",
    "Converted Figma designs into pixel-accurate, fully responsive interfaces",
    "Implemented SEO improvements with the Next.js Metadata API and server rendering",
    "Refactored and debugged existing codebases to improve reliability and maintainability",
    "Collaborated using Git/GitHub and shipped to production via Vercel",
  ],
};

// ============================================================================
// SERVICES — "How I Can Help"
// ============================================================================
export const services = [
  { no: "01", title: "Next.js App Development", desc: "Full Next.js apps on the App Router — with SSR, SSG, or ISR chosen per page for the best speed and SEO." },
  { no: "02", title: "Performance Optimization", desc: "Improve Core Web Vitals and load times with caching, image/font optimization, code splitting, and smaller bundles." },
  { no: "03", title: "SEO-Friendly Websites", desc: "Server-rendered, statically generated pages with proper metadata so your site ranks and loads instantly." },
  { no: "04", title: "React Development", desc: "Modern, scalable React apps with clean state management and reusable, maintainable components." },
  { no: "05", title: "Figma to React / Next.js", desc: "Pixel-accurate, fully responsive interfaces converted from Figma into production-ready code." },
  { no: "06", title: "API Integration", desc: "Connect frontends to REST APIs with caching, revalidation, and proper loading/error/empty states." },
  { no: "07", title: "Component Systems & Storybook", desc: "Reusable, documented, accessible UI component libraries that keep teams fast and consistent." },
  { no: "08", title: "Bug Fixing & Rescue Work", desc: "Fix issues, refactor messy code, and ship new features on existing React/Next.js projects." },
  { no: "09", title: "AI-Accelerated Delivery", desc: "Ship faster with an AI-assisted workflow — Claude, Cursor & Kiro with careful prompt management and human review, so speed never costs quality." },
];

// ============================================================================
// DEVELOPMENT PROCESS
// ============================================================================
export const process = [
  { no: "01", title: "Understand", desc: "Understand requirements and user flows." },
  { no: "02", title: "Design", desc: "Review designs and identify edge cases." },
  { no: "03", title: "Build", desc: "Create reusable and maintainable components." },
  { no: "04", title: "Integrate", desc: "Connect APIs and implement business workflows." },
  { no: "05", title: "Test", desc: "Test different user states, devices, and scenarios." },
  { no: "06", title: "Improve", desc: "Fix issues and improve performance and usability." },
];

// ============================================================================
// UPWORK / FREELANCE — capabilities list.
// NOTE: intentionally NO fake earnings, JSS, client count, reviews, or jobs.
// ============================================================================
export const freelanceCapabilities = [
  "Next.js (SSR / SSG / ISR)",
  "React Development",
  "Performance Optimization",
  "SEO & Core Web Vitals",
  "Figma to React",
  "Responsive UI",
  "API Integration & Caching",
  "Tailwind CSS",
  "Storybook",
  "Bug Fixing & Refactoring",
];
