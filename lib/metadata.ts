import type { Metadata } from "next";

import { getDictionary } from "@/data/dictionary";
import { locales, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const ogImage = `${siteUrl}/og-image.png`;

export function buildPageMetadata({
  locale,
  title,
  description,
  path = "",
}: {
  locale: Locale;
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const { site } = getDictionary(locale);
  const fullTitle = title ? `${title} | DevStack Labs` : site.title;
  const fullDescription = description ?? site.description;
  const url = `${siteUrl}/${locale}${path}`;

  return {
    title: fullTitle,
    description: fullDescription,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        locales.map((item) => [item, `${siteUrl}/${item}${path}`]),
      ),
    },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description: fullDescription,
      siteName: "DevStack Labs",
      locale: locale === "es" ? "es_MX" : "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: "DevStack Labs" }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
    },
  };
}
