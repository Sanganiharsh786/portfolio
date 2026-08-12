import { projects } from "@/data/projects";

// Update this to your deployed domain.
const baseUrl = "https://your-domain.com";

export default function sitemap() {
  const now = new Date();
  const projectRoutes = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: baseUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projectRoutes,
  ];
}
