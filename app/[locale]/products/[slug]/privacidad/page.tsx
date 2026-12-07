import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/site/legal-page";
import { fill, getDictionary } from "@/data/dictionary";
import { legalSlugs, privacyPolicies } from "@/data/legal";
import { getProductBySlug } from "@/data/products";
import { buildPageMetadata } from "@/lib/metadata";
import { getLocalizedHref, isValidLocale, locales, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    legalSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = isValidLocale(locale) ? getProductBySlug(locale, slug) : undefined;
  const policy = privacyPolicies[slug];
  if (!product || !policy || !isValidLocale(locale)) return {};
  const { legal } = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: fill(legal.privacyTitle, { name: product.name }),
    description: policy.paragraphs[locale][0],
    path: `/products/${slug}/privacidad`,
  });
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const currentLocale = locale as Locale;
  const product = getProductBySlug(currentLocale, slug);
  const policy = privacyPolicies[slug];
  if (!product || !policy) notFound();

  const { legal, site } = getDictionary(currentLocale);

  return (
    <LegalPage
      title={fill(legal.privacyTitle, { name: product.name })}
      meta={`${legal.updated} ${policy.lastUpdated}`}
      backHref={getLocalizedHref(currentLocale, `/products/${slug}`)}
      backLabel={fill(legal.backTo, { name: product.name })}
    >
      {policy.paragraphs[currentLocale].map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        {legal.contactPrompt}{" "}
        <a
          href={`mailto:${site.contactEmail}`}
          className="font-medium text-slate-900 underline underline-offset-4"
        >
          {site.contactEmail}
        </a>
      </p>
    </LegalPage>
  );
}
