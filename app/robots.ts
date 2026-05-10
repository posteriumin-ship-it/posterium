import type { MetadataRoute } from "next";

const SITE_URL = "https://posteriumin.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/owner/", "/modeli", "/modeli/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
