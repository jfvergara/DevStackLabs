import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Mail, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";

import { LocalPrice } from "@/components/site/local-price";
import { PhoneShot } from "@/components/site/phone-shot";
import { StoreButtons } from "@/components/site/store-buttons";
import { Button } from "@/components/ui/button";
import { fill, getDictionary } from "@/data/dictionary";
import { getAllProductSlugs, getProductBySlug } from "@/data/products";
import { buildPageMetadata } from "@/lib/metadata";
import { getLocalizedHref, isValidLocale, locales, type Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllProductSlugs().map((slug) => ({ locale, slug })),
  );
}

const productTitles: Record<string, Record<Locale, string>> = {
  obraclaro: {
    es: "ObraClaro: cotizaciones y facturas para contratistas",
    en: "ObraClaro: quotes and invoices for contractors",
  },
  tallerpro: {
    es: "Taller Pro: cotizaciones, presupuestos y facturas para tu taller",
    en: "Taller Pro: quotes, estimates, and invoices for auto workshops",
  },
  floreriapro: {
    es: "Florería Pro: cotizaciones, presupuestos y facturas para tu florería",
    en: "Florería Pro: quotes, estimates, and invoices for flower shops",
  },
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const product = getProductBySlug(locale, slug);

  if (!product) {
    return buildPageMetadata({
      locale,
      title: getDictionary(locale).productDetail.notFoundTitle,
      path: `/products/${slug}`,
    });
  }

  return buildPageMetadata({
    locale,
    title: productTitles[product.slug]?.[locale] ?? product.name,
    description: `${product.shortDescription} ${
      locale === "es"
        ? "Pago único, sin suscripción."
        : "One-time payment, no subscription."
    }`,
    path: `/products/${product.slug}`,
  });
}

/** Splits "Title: explanation" feature strings so the title can be bold. */
function splitFeature(feature: string) {
  const index = feature.indexOf(": ");
  if (index === -1) return { title: feature, detail: "" };
  return {
    title: feature.slice(0, index),
    detail: feature.slice(index + 2),
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const dictionary = getDictionary(currentLocale);
  const { productDetail, ui, productsPage, site } = dictionary;
  const product = getProductBySlug(currentLocale, slug);

  if (!product) {
    notFound();
  }

  const supportHref = getLocalizedHref(
    currentLocale,
    `/products/${product.slug}/soporte`,
  );
  const privacyHref = getLocalizedHref(
    currentLocale,
    `/products/${product.slug}/privacidad`,
  );
  const heroShot = product.screenshots[0];
  const live = product.status === "live";
  const values = { name: product.name };

  return (
    <>
      <section className="overflow-hidden border-b border-slate-200 bg-slate-50">
        <div className="container-shell pt-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-sm text-slate-500">
              <li>
                <Link
                  href={getLocalizedHref(currentLocale, "/products")}
                  className="hover:text-slate-900"
                >
                  {productsPage.title}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-slate-900">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>

        <div className="container-shell grid items-center gap-12 pb-0 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_1fr] lg:pb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-4">
              {product.iconPath ? (
                <Image
                  src={assetPath(product.iconPath)}
                  alt=""
                  width={72}
                  height={72}
                  priority
                  className="h-[72px] w-[72px] rounded-[18px] ring-1 ring-slate-900/5"
                />
              ) : null}
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  {product.name}
                </h1>
                <p className="mt-1 text-[15px] text-slate-500">
                  {product.audience}
                </p>
              </div>
            </div>
            <p className="mt-8 text-xl font-medium leading-8 text-slate-900">
              {product.tagline}
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {product.overview}
            </p>
            <div className="mt-8">
              <LocalPrice
                prices={product.prices}
                locale={currentLocale}
                labels={ui}
                variant="large"
              />
              <p className="mt-2 text-sm text-slate-600">
                {productDetail.priceDetail}
              </p>
            </div>
            <div className="mt-6">
              <StoreButtons product={product} labels={ui} />
            </div>
            <p className="mt-6 flex gap-4 text-sm text-slate-500">
              <Link href={supportHref} className="underline-offset-4 hover:text-slate-900 hover:underline">
                {ui.support}
              </Link>
              <Link href={privacyHref} className="underline-offset-4 hover:text-slate-900 hover:underline">
                {ui.privacy}
              </Link>
            </p>
          </div>

          {heroShot?.imagePath ? (
            <div className="flex justify-center lg:justify-end">
              <PhoneShot
                src={heroShot.imagePath}
                alt={heroShot.title}
                priority
                className="w-[240px] translate-y-6 sm:w-[270px] lg:translate-y-0"
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className="container-shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              {productDetail.audienceTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {product.targetUsers.map((user) => (
                <li
                  key={user}
                  className="rounded-lg border border-slate-200 px-4 py-3 text-[15px] text-slate-700"
                >
                  {user}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              {productDetail.featuresTitle}
            </h2>
            <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {product.keyFeatures.map((feature) => {
                const { title, detail } = splitFeature(feature);
                return (
                  <li key={feature} className="flex gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    {detail ? (
                      <p className="text-[15px] leading-6 text-slate-600">
                        <span className="font-medium text-slate-900">{title}.</span>{" "}
                        {detail.charAt(0).toUpperCase() + detail.slice(1)}
                      </p>
                    ) : (
                      <p className="text-[15px] leading-6 text-slate-700">{title}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-shell">
        <div className="flex gap-4 rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
          <ShieldCheck
            className="h-6 w-6 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {productDetail.privacyTitle}
            </h2>
            <p className="mt-2 max-w-3xl text-[15px] leading-7 text-slate-700">
              {product.problem}
            </p>
          </div>
        </div>
      </section>

      {product.screenshots.length > 0 ? (
        <section className="container-shell py-16 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            {productDetail.screenshotsTitle}
          </h2>
          <ul
            className={`mt-8 grid grid-cols-2 gap-x-5 gap-y-10 ${
              product.screenshots.length <= 4
                ? "sm:grid-cols-4 lg:mx-auto lg:max-w-4xl"
                : "sm:grid-cols-3 lg:grid-cols-6"
            }`}
          >
            {product.screenshots
              .filter((shot) => shot.imagePath)
              .map((shot) => (
                <li key={shot.title}>
                  <PhoneShot
                    src={shot.imagePath!}
                    alt={shot.title}
                    className="rounded-[1.1rem]"
                  />
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">
                    {shot.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    {shot.caption}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="container-shell grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {productDetail.pricingTitle}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              {fill(productDetail.pricingCompare, values)}
            </p>
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-sm font-medium text-slate-500">{product.name}</p>
              <LocalPrice
                prices={product.prices}
                locale={currentLocale}
                labels={ui}
                variant="large"
                className="mt-1"
              />
              <ul className="mt-6 space-y-3">
                {productDetail.pricingPoints.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    {fill(point, values)}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              {productDetail.faqTitle}
            </h2>
            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {productDetail.faq.map((item) => (
                <div key={item.question} className="py-5">
                  <dt className="font-semibold text-slate-900">
                    {fill(item.question, values)}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-7 text-slate-600">
                    {fill(item.answer, values)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        </section>

      <section className="container-shell py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 px-6 py-10 sm:px-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            {product.iconPath ? (
              <Image
                src={assetPath(product.iconPath)}
                alt=""
                width={56}
                height={56}
                className="h-14 w-14 rounded-[14px]"
              />
            ) : null}
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {fill(
                  live ? productDetail.downloadTitle : productDetail.comingSoonTitle,
                  values,
                )}
              </h2>
              <p className="mt-1 text-slate-300">
                {live
                  ? fill(productDetail.downloadDescription, values)
                  : productDetail.comingSoonDescription}
              </p>
            </div>
          </div>
          {live ? (
            <StoreButtons product={product} labels={ui} inverted />
          ) : (
            <Button
              href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(
                fill(productDetail.notifySubject, values),
              )}`}
              variant="inverted"
              size="lg"
              className="shrink-0"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {productDetail.notifyMe}
            </Button>
          )}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          {productDetail.helpTitle}{" "}
          <Link href={supportHref} className="font-medium text-slate-900 underline-offset-4 hover:underline">
            {ui.support}
          </Link>
        </p>
      </section>
    </>
  );
}
