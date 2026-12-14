import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/projects",
    ...projects.map((p) => `/projects/${p.slug}`),
    "/news",
    "/service-areas",
    "/reviews",
    "/request-estimate",
    "/submit-project",
    "/contact",
    "/privacy",
    "/accessibility",
  ];
  const now = new Date();
  return paths.map((p) => {
    const clean = p === "/" ? "" : p;
    return {
      url: `${site.url}${clean || "/"}`,
      lastModified: now,
      changeFrequency: p === "/" ? "weekly" : "monthly",
      priority: p === "/" ? 1 : p.startsWith("/services") ? 0.9 : 0.7,
      alternates: { languages: { "en-US": `${site.url}${clean || "/"}`, "es-US": `${site.url}/es${clean}` } },
    };
  });
}
