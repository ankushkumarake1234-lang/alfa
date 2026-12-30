import type { MetadataRoute } from "next";
import { PRIMARY_NAV } from "@/config/navigation";
import { SERVICE_DETAILS } from "@/config/services";
import { SITE_URL } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = PRIMARY_NAV.map((item) => ({
    url: `${SITE_URL}${item.href === "/" ? "" : item.href}`,
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.85,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_DETAILS.map(
    (service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  return [...staticRoutes, ...serviceRoutes];
}
