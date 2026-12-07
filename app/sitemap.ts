import type { MetadataRoute } from "next";

import { legalSlugs } from "@/data/legal";
import { getAllProductSlugs } from "@/data/products";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/products", "/services", "/about", "/contact"];
  const productRoutes = getAllProductSlugs().map((slug) => `/products/${slug}`);
  const legalRoutes = legalSlugs.flatMap((slug) => [
    `/products/${slug}/soporte`,
    `/products/${slug}/privacidad`,
  ]);

  return locales.flatMap((locale) =>
    [...routes, ...productRoutes, ...legalRoutes].map((route) => ({
      url: `${siteUrl}/${locale}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : route.split("/").length > 3 ? 0.4 : 0.8,
    })),
  );
}
