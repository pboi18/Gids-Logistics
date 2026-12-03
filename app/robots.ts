import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/components/site-config";

export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.VERCEL_ENV === "preview";

  return {
    rules: {
      userAgent: "*",
      ...(isPreview ? { disallow: "/" } : { allow: "/" }),
    },
    sitemap: new URL("/sitemap.xml", SITE_ORIGIN).toString(),
    host: new URL(SITE_ORIGIN).host,
  };
}
