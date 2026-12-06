import { MetadataRoute } from "next";
import { projects } from "@/lib/projects-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.rahulxiao.cloud";
  const routes = [
    "", "/about", "/projects", "/experiences", "/skills", "/services", "/contact", "/hire",
    ...projects.map((p) => `/projects/${p.id}`),
  ];
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: r === "" ? 1 : 0.8,
  }));
}
