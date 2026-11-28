import { site } from "@/data/config";

export default function manifest() {
  return {
    name: `${site.name} — ${site.title}`,
    short_name: site.shortName,
    description:
      "Software Engineer specializing in React, Next.js and TypeScript, building fast, modern and production-ready web applications.",
    start_url: "/",
    display: "standalone",
    background_color: "#080b12",
    theme_color: "#080b12",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
