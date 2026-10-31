import type { MetadataRoute } from "next";
import { NAV, SITE_URL } from "@/data/site";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  // Omit lastModified rather than claiming every page changed on each build.
  return [...NAV.map(({ href }) => href), ...SERVICES.map((s) => `/services/${s.slug}`)]
    .map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
