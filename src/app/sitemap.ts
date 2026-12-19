import type { MetadataRoute } from "next";
import { getSiteConfig } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteConfig = getSiteConfig();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.siteUrl;
  const now = new Date();

  const routes = ["", "/about", "/gallery", "/services", "/contact"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "/gallery" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
