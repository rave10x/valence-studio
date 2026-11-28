import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { SERVICE_DETAILS } from "@/data/services-detail";
import { CASE_STUDIES } from "@/data/case-studies";
import { JOURNAL_ARTICLES } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/work",
    "/about",
    "/process",
    "/pricing",
    "/journal",
    "/contact",
  ];

  const dynamicRoutes = [
    ...SERVICE_DETAILS.map((s) => `/services/${s.slug}`),
    ...CASE_STUDIES.map((c) => `/work/${c.slug}`),
    ...JOURNAL_ARTICLES.map((j) => `/journal/${j.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date("2026-11-28"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
