import type { MetadataRoute } from "next";
import { SITE_URL, sitemapPages } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPages.map((page) => ({
    url: new URL(page.path, SITE_URL).toString(),
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : 0.7,
  }));
}
