import { publishedProjects } from "@/data/projects";
import { siteUrl } from "@/data/config";

export default function sitemap() {
  const now = new Date();
  const projectRoutes = publishedProjects.map((p) => ({
    url: `${siteUrl}/projects/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    { url: siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projectRoutes,
  ];
}
