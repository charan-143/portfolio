import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { getAllArticles } from "@/lib/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/about", "/writing", "/resume", "/contact"].map(
    (route) => ({
      url: `${SITE.url}${route}`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${SITE.url}/projects/${p.slug}`,
    lastModified: "2026-12-28",
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = getAllArticles().map((a) => ({
    url: `${SITE.url}/writing/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
