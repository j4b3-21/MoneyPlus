import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/emi-calculator", "/contact"];
  return routes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    lastModified: "2026-12-18",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
