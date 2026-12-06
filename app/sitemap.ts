import { MetadataRoute } from "next";
import { projects } from "@/lib/projects-data";

// No lastModified: a build-time date on every URL says nothing true about change.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.rahulxiao.cloud";
  const routes = [
    "", "/about", "/projects", "/experiences", "/skills", "/services", "/contact", "/hire",
    ...projects.map((p) => `/projects/${p.id}`),
  ];
  return routes.map((r) => ({ url: `${base}${r}` }));
}
