import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CtaSection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";
import { getDictionary } from "@/data/dictionary";
import { buildPageMetadata } from "@/lib/metadata";
import { getLocalizedHref, isValidLocale, type Locale } from "@/lib/i18n";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const { about } = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: about.metaTitle,
    description: about.metaDescription,
    path: "/about",
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const { about } = getDictionary(currentLocale);

  return (
    <>
      <PageHeader title={about.title} description={about.lead} />

      <section className="container-shell py-14 sm:py-20">
        <div className="max-w-2xl space-y-6 text-lg leading-8 text-slate-700">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="container-shell py-14 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            {about.principlesTitle}
          </h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-3">
            {about.principles.map((principle, index) => (
              <div key={principle.title} className="border-t border-slate-300 pt-5">
                <dt className="text-base font-semibold text-slate-900">
                  <span className="mr-2 text-slate-400 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {principle.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-6 text-slate-600">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaSection
        title={about.ctaTitle}
        description={about.ctaDescription}
        label={about.ctaLabel}
        href={getLocalizedHref(currentLocale, "/contact")}
      />
    </>
  );
}
