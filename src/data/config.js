// ============================================================================
// SITE CONFIG — single source of truth for everything the site says.
//
// RULE FOR THIS FILE: only put things here that are TRUE. No invented clients,
// user counts, revenue, ratings or project metrics. If a number can't be
// verified, it doesn't belong on the page.
// ============================================================================

export const siteUrl = "https://portfolio-one-smoky-12.vercel.app";

export const site = {
  name: "Harsh Sangani",
  legalName: "Sangani Harsh Jaysukhbhai",
  shortName: "Harsh Sangani",
  role: "Software Engineer",
  // Used in the <title>, footer and structured data.
  title: "Software Engineer — React, Next.js & TypeScript",
  experience: "2.5+ Years Experience",
  experienceShort: "2.5+",
  location: "Ahmedabad, Gujarat, India",
  locationShort: "Ahmedabad, India",
  company: "ThinkNovus Private Limited",
  email: "sanganiharsh786@gmail.com",
  availability: "Available for freelance & full-time opportunities",

  // Local time shown by the live clocks. IST has no daylight saving, so a
  // fixed offset is exact all year round.
  timeZone: { label: "IST", city: "Ahmedabad", offsetMinutes: 330 },
  // Rough desk hours in local time (24h). Only drives the "at my desk / off
  // for the day" hint next to the clock — adjust to match reality.
  workingHours: { start: 10, end: 19 },

  // Path to a resume PDF placed in /public (e.g. "/resume.pdf").
  // Leave empty and every "Download Résumé" button stays hidden.
  resumeUrl: "",

  socials: {
    github: "https://github.com/sanganiharsh786",
    linkedin: "https://www.linkedin.com/in/harsh-sangani-38334222a/",
    email: "mailto:sanganiharsh786@gmail.com",
    // Full number in international format without "+" (e.g. "919876543210").
    // Leave empty and the WhatsApp contact channel stays hidden.
    whatsapp: "",
  },
};

// Primary navigation — shared by the header and the footer.
export const navItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

// ============================================================================
// HERO — the five things a visitor must understand in five seconds.
// ============================================================================
export const hero = {
  badge: "Available for freelance & frontend/full-stack opportunities",
  // Shown above the headline, inside the <h1>, next to the name.
  kicker: "React & Next.js Developer",
  headline: {
    lead: "I build",
    // Cycled in the hero; the first entry is what screen readers and
    // reduced-motion visitors get.
    rotating: ["modern web apps", "SaaS platforms", "dashboards", "marketplaces"],
    accent: "that turn ideas into products.",
  },
  supporting:
    "Software Engineer specializing in React, Next.js and TypeScript — building fast, scalable and production-ready web applications, SaaS platforms, dashboards and digital experiences.",
  primaryCta: { label: "View My Work", href: "/#work" },
  secondaryCta: { label: "Let's Work Together", href: "/#contact" },
  // Small credibility row under the CTAs.
  meta: ["2.5+ Years Experience", "React / Next.js / TypeScript", "Available for Freelance"],
};

// ============================================================================
// THE MOTIF — idea → interface → product. Reused in the hero visual and in
// "How I Work" so the site has one memorable through-line.
// ============================================================================
export const stages = [
  { key: "idea", label: "IDEA", caption: "Understand the problem" },
  { key: "design", label: "DESIGN", caption: "Shape the experience" },
  { key: "build", label: "BUILD", caption: "Engineer the product" },
  { key: "ship", label: "SHIP", caption: "Deploy and iterate" },
];

// ============================================================================
// CREDIBILITY STRIP — factual only.
// ============================================================================
export const credibility = [
  { value: "2.5+", label: "Years building for production" },
  { value: "React / Next.js", label: "Primary stack, every day" },
  { value: "TypeScript", label: "Typed, maintainable codebases" },
  { value: "Available", label: "For freelance & full-time" },
];

// ============================================================================
// ABOUT
// ============================================================================
export const about = {
  lead: "I'm a Software Engineer focused on building modern web applications with React, Next.js and TypeScript.",
  paragraphs: [
    "I care about the details users actually feel — how fast a page becomes interactive, whether a layout holds up on a 360px screen, whether a form tells you what went wrong. Most of my work sits where product decisions meet implementation: turning a rough requirement into a flow, then into components that a team can keep extending.",
    "For the past 2.5 years I've been building production applications at ThinkNovus — marketplaces, AI-driven SaaS tools and content platforms — working across rendering strategy, API integration, reusable component architecture and the responsive behaviour that makes an app usable everywhere.",
  ],
  facts: [
    { label: "Role", value: "Software Engineer" },
    { label: "Experience", value: "2.5+ Years" },
    { label: "Company", value: "ThinkNovus Private Limited" },
    { label: "Location", value: "Ahmedabad, India" },
    { label: "Focus", value: "React · Next.js · TypeScript · UI Design" },
  ],
};

// ============================================================================
// SERVICES — what a client can hire me to build.
// ============================================================================
export const services = [
  {
    no: "01",
    title: "SaaS Applications",
    desc: "Dashboards, authentication, user management, subscription flows and API-driven product surfaces built to grow with the business.",
    points: ["Dashboards & admin panels", "Auth & user management", "Subscription & billing flows"],
  },
  {
    no: "02",
    title: "Custom Web Applications",
    desc: "Business-specific applications with a modern React / Next.js architecture — designed around your actual workflow, not a template.",
    points: ["Search & filtering systems", "Multi-step product flows", "REST API integration"],
  },
  {
    no: "03",
    title: "Business Websites",
    desc: "Fast, responsive, SEO-friendly marketing sites for startups and businesses, server-rendered so they load instantly and rank well.",
    points: ["SSR / SSG rendering", "Core Web Vitals tuning", "Metadata & structured data"],
  },
  {
    no: "04",
    title: "UI Engineering",
    desc: "Figma to React / Next.js implementation — pixel-accurate, responsive and built as reusable components your team can own.",
    points: ["Figma → production code", "Reusable component systems", "Accessible, responsive UI"],
  },
];

// ============================================================================
// WHY WORK WITH ME
// ============================================================================
export const whyWorkWithMe = [
  {
    title: "Product Thinking",
    desc: "I ask what the product needs to do before deciding how to build it. Fewer wrong turns, less rework.",
  },
  {
    title: "Modern Engineering",
    desc: "React, Next.js and TypeScript with reusable, typed, maintainable architecture — code your next developer can read.",
  },
  {
    title: "Performance",
    desc: "Fast interfaces and responsive experiences, with real attention to Core Web Vitals and perceived speed.",
  },
  {
    title: "Communication",
    desc: "Clear updates, practical problem solving and transparent progress. You always know where the work stands.",
  },
];

// ============================================================================
// HOW I WORK — mapped onto the idea → ship motif above.
// ============================================================================
export const process = [
  {
    no: "01",
    stage: "IDEA",
    title: "Understand",
    desc: "Understand the product, its users and the business requirement — including the edge cases nobody wrote down.",
  },
  {
    no: "02",
    stage: "DESIGN",
    title: "Plan",
    desc: "Choose the architecture, rendering strategy and component structure that fit the problem and the timeline.",
  },
  {
    no: "03",
    stage: "BUILD",
    title: "Build",
    desc: "Develop the product with clean, reusable, scalable components and properly handled loading, empty and error states.",
  },
  {
    no: "04",
    stage: "SHIP",
    title: "Ship",
    desc: "Test across devices and states, optimize performance, deploy — then iterate on what real usage reveals.",
  },
];

// ============================================================================
// SKILLS — grouped, deliberately short. A wall of logos proves nothing.
// ============================================================================
export const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "PostgreSQL"],
  },
  {
    title: "Design",
    items: ["Figma", "UI/UX Design", "Design Systems", "Prototyping", "Responsive Design"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Vercel", "Storybook"],
  },
];

// ============================================================================
// EXPERIENCE — an array so additional roles slot in without a code change.
// ============================================================================
export const experience = [
  {
    company: "ThinkNovus Private Limited",
    position: "Frontend Web Developer",
    duration: "2.5+ Years",
    location: "Ahmedabad, India",
    current: true,
    description:
      "Building production web applications with Next.js and React — marketplace, AI-powered SaaS and content platforms — from interface architecture through API integration and release.",
    bullets: [
      "Built production applications on the Next.js App Router, selecting SSR, SSG or client rendering per page based on how the data actually changes.",
      "Developed complex search and filtering interfaces, including a multi-facet space-discovery experience with location, date, guest, price and amenity filters.",
      "Implemented AI content-generation workflows — multi-step property input, customization and delivery flows — for a real-estate marketing platform.",
      "Built reusable, accessible component systems documented in Storybook so features could be assembled instead of rewritten.",
      "Integrated REST APIs with caching and revalidation, and handled loading, empty and error states as first-class UI rather than afterthoughts.",
      "Converted Figma designs into pixel-accurate, fully responsive interfaces across desktop, tablet and mobile.",
      "Improved load performance and Core Web Vitals through code splitting, image and font optimization, and reduced bundle size.",
    ],
    stack: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "REST APIs", "Storybook"],
  },
];

// ============================================================================
// TECHNICAL CRAFT
// ============================================================================
export const craft = [
  {
    title: "Performance",
    desc: "Rendering strategy chosen per page, code splitting, image and font optimization, and Core Web Vitals treated as a requirement rather than a report card.",
  },
  {
    title: "Architecture",
    desc: "Reusable typed components, a predictable file structure and clear data boundaries — so features get added without the codebase getting worse.",
  },
  {
    title: "Accessibility",
    desc: "Semantic HTML, correct heading order, visible focus states, keyboard-operable menus and forms, and respect for reduced-motion preferences.",
  },
  {
    title: "Responsive Design",
    desc: "Mobile-first layouts verified from 320px upward — no horizontal scroll, no clipped text, no interaction that only works with a mouse.",
  },
];

// ============================================================================
// GLOBAL REACH — remote availability. Factual only: no client counts, no
// "worked with 40 companies worldwide".
// ============================================================================
export const globalReach = {
  eyebrow: "Freelance · Remote",
  title: "Working with teams across time zones",
  body: "I work remotely with founders and product teams wherever they are — from a scoped feature to a full build. Clear written updates, predictable handoffs, and code your team can pick up after I hand it over.",
  points: [
    "Remote-first, async-friendly workflow",
    "Based in Ahmedabad, India (IST · UTC+5:30)",
    "Comfortable working to your team's process and tooling",
    "Available for both freelance projects and full-time roles",
  ],
  badges: ["Remote-first", "Async-friendly", "Fast to reply"],
};

// ============================================================================
// FAQ — the questions a client actually asks before reaching out. Answering
// them here removes friction right before the contact section. Renders only
// while the array has entries.
// ============================================================================
export const faq = [
  {
    q: "What kind of projects do you take on?",
    a: "SaaS applications, custom web applications, business websites and Figma-to-code UI engineering — either as a freelance engagement or embedded in your team. That ranges from a single scoped feature to a full product build.",
  },
  {
    q: "How do we start a project?",
    a: "Send a message describing what you're building. I'll come back with how I'd approach it — architecture, scope and a realistic timeline — before you commit to anything.",
  },
  {
    q: "How do you price your work?",
    a: "We scope the work together first, then agree the cost before anything starts — a fixed price for a clearly defined build, or an ongoing arrangement for longer engagements. No surprises mid-project.",
  },
  {
    q: "Can you work with an existing codebase or team?",
    a: "Yes. I currently build production applications inside a product team, so I'm comfortable joining an existing codebase, process and tooling rather than insisting on a rewrite.",
  },
  {
    q: "What happens after launch?",
    a: "You get a clean, documented handover your team can pick up — and I'm available for iteration and ongoing support once real usage starts revealing what to improve next.",
  },
];

// ============================================================================
// TESTIMONIALS
// ----------------------------------------------------------------------------
// INTENTIONALLY EMPTY. The section is fully built and renders automatically as
// soon as a real entry is added here. Do NOT add invented quotes.
//
//   { quote: "…", name: "…", role: "…", company: "…", link: "" }
// ============================================================================
export const testimonials = [];
