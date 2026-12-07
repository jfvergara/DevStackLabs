import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Code2, Smartphone, Workflow, Globe } from "lucide-react";
import { notFound } from "next/navigation";

import { CtaSection } from "@/components/site/cta-section";
import { PageHeader } from "@/components/site/page-header";
import { getDictionary } from "@/data/dictionary";
import { getProducts } from "@/data/products";
import { buildPageMetadata } from "@/lib/metadata";
import { getLocalizedHref, isValidLocale, type Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/utils";

type ServicesPageProps = {
  params: Promise<{ locale: string }>;
};

const serviceIcons = [Smartphone, Globe, Code2, Workflow];

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const { servicesPage } = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: servicesPage.metaTitle,
    description: servicesPage.metaDescription,
    path: "/services",
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const { servicesPage } = getDictionary(currentLocale);
  const products = getProducts(currentLocale);

  return (
    <>
      <PageHeader title={servicesPage.title} description={servicesPage.description} />

      <section className="container-shell py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {servicesPage.services.map((service, index) => {
            const Icon = serviceIcons[index] ?? Code2;
            return (
              <article
                key={service.title}
                className="rounded-xl border border-slate-200 p-6 sm:p-8"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-lg font-semibold text-slate-900">
                  {service.title}
                </h2>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="container-shell grid items-center gap-8 py-14 sm:py-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              {servicesPage.proofTitle}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-7 text-slate-600">
              {servicesPage.proofDescription}
            </p>
          </div>
          <ul className="flex flex-wrap gap-6 md:justify-end">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={product.productHref}
                  className="flex flex-col items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
                >
                  {product.iconPath ? (
                    <Image
                      src={assetPath(product.iconPath)}
                      alt=""
                      width={64}
                      height={64}
                      className="h-16 w-16 rounded-[16px] ring-1 ring-slate-900/5"
                    />
                  ) : null}
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title={servicesPage.ctaTitle}
        description={servicesPage.ctaDescription}
        label={servicesPage.ctaLabel}
        href={getLocalizedHref(currentLocale, "/contact")}
      />
    </>
  );
}
