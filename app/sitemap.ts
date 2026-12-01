import type { MetadataRoute } from "next";
import { SITE_ORIGIN, pageTitles } from "@/components/site-config";

const sitePagePaths = ["/", ...Object.keys(pageTitles).map((slug) => `/${slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return sitePagePaths.map((pathname) => ({
    url: new URL(pathname, SITE_ORIGIN).toString(),
    changeFrequency: pathname === "/" ? "weekly" : "monthly",
    priority: pathname === "/" ? 1 : 0.8,
  }));
}
