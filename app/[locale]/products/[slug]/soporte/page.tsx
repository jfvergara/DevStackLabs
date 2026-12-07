import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/site/legal-page";
import { Button } from "@/components/ui/button";
import { fill, getDictionary } from "@/data/dictionary";
import { legalSlugs } from "@/data/legal";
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
  if (!isValidLocale(locale)) return {};
  const product = getProductBySlug(locale, slug);
  if (!product) return {};
  const { legal } = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: fill(legal.supportTitle, { name: product.name }),
    description: fill(legal.supportDescription, { name: product.name }),
    path: `/products/${slug}/soporte`,
  });
}

export default async function SupportPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const currentLocale = locale as Locale;
  const product = getProductBySlug(currentLocale, slug);
  if (!product) notFound();

  const { legal, site, contact } = getDictionary(currentLocale);
  const subject = encodeURIComponent(fill(legal.supportTitle, { name: product.name }));

  return (
    <LegalPage
      title={fill(legal.supportTitle, { name: product.name })}
      backHref={getLocalizedHref(currentLocale, `/products/${slug}`)}
      backLabel={fill(legal.backTo, { name: product.name })}
    >
      <p>{fill(legal.supportDescription, { name: product.name })}</p>
      <p className="text-slate-500">{contact.supportDescription}</p>
      <div className="pt-2">
        <Button href={`mailto:${site.contactEmail}?subject=${subject}`} size="lg">
          <Mail className="h-4 w-4" aria-hidden="true" />
          {legal.supportCta}
        </Button>
      </div>
      <p className="text-sm text-slate-500">{site.contactEmail}</p>
    </LegalPage>
  );
}
