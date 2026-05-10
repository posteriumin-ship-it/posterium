import type { MetadataRoute } from "next";
import {
  POSTER_ORDER_ROUTE,
  POSTER_PRODUCT_PAGES,
  POSTER_START_ROUTE,
  buildPosterProductHref,
} from "@/lib/poster-start";

const SITE_URL = "https://posteriumin.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = [
    { path: "/", priority: 1 },
    { path: "/posteri", priority: 0.8 },
    { path: POSTER_ORDER_ROUTE, priority: 0.9 },
    { path: POSTER_START_ROUTE, priority: 0.75 },
    { path: "/posteri/photo-guide", priority: 0.62 },
    { path: "/posteri/help", priority: 0.58 },
    { path: "/posteri/about", priority: 0.5 },
    { path: "/pomoc", priority: 0.5 },
    { path: "/kontakt", priority: 0.5 },
    ...POSTER_PRODUCT_PAGES.map((product) => ({
      path: buildPosterProductHref(product.productSlug),
      priority: 0.72,
    })),
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
