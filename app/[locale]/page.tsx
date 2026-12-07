import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Ban, Check, Smartphone, WifiOff } from "lucide-react";
import { notFound } from "next/navigation";

import { PhoneShot } from "@/components/site/phone-shot";
import { ProductCard } from "@/components/site/product-card";
import { Button } from "@/components/ui/button";
import { getDictionary } from "@/data/dictionary";
import { getProducts } from "@/data/products";
import { buildPageMetadata } from "@/lib/metadata";
import { getLocalizedHref, isValidLocale, type Locale } from "@/lib/i18n";
import { assetPath, formatMxn } from "@/lib/utils";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

const principleIcons = [WifiOff, Smartphone, Ban];

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  return buildPageMetadata({ locale, path: "" });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const { home, ui } = getDictionary(currentLocale);
  const products = getProducts(currentLocale);
  const heroShots = products
    .map((product) => ({ name: product.name, shot: product.screenshots[0] }))
    .filter((item) => item.shot?.imagePath);

  return (
    <>
      <section className="overflow-hidden border-b border-slate-200 bg-slate-50">
        <div className="container-shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div className="max-w-xl">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {home.heroTitle}
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              {home.heroDescription}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                href={getLocalizedHref(currentLocale, "/products")}
                size="lg"
              >
                {home.heroPrimaryCta}
              </Button>
              <Button
                href={getLocalizedHref(currentLocale, "/contact")}
                variant="secondary"
                size="lg"
              >
                {home.heroSecondaryCta}
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {home.heroHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
                >
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="relative mx-auto flex w-full max-w-md items-end justify-center gap-3 sm:gap-4 lg:max-w-none"
            aria-hidden="true"
          >
            {heroShots.slice(0, 3).map((item, index) => (
              <PhoneShot
                key={item.name}
                src={item.shot.imagePath!}
                alt=""
                priority
                className={
                  index === 1
                    ? "w-[36%] max-w-[210px]"
                    : "mb-8 w-[30%] max-w-[180px]"
                }
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            {home.productsTitle}
          </h2>
          <p className="mt-3 text-lg leading-8 text-slate-600">
            {home.productsDescription}
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              viewDetailsLabel={ui.viewDetails}
              comingSoonLabel={ui.comingSoon}
              oneTimeLabel={ui.oneTimePayment}
            />
          ))}
        </div>
      </section>

      <section className="bg-slate-900">
        <div className="container-shell grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {home.pricingTitle}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
              {home.pricingDescription}
            </p>
            <ul className="mt-8 space-y-3">
              {home.pricingPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-slate-200">
                  <Check className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <ul className="divide-y divide-slate-100 rounded-xl bg-white">
            {products
              .filter((product) => product.priceMxn)
              .map((product) => (
                <li key={product.slug}>
                  <Link
                    href={product.productHref}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 sm:px-6"
                  >
                    {product.iconPath ? (
                      <Image
                        src={assetPath(product.iconPath)}
                        alt=""
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-[11px]"
                      />
                    ) : null}
                    <span className="flex-1">
                      <span className="block font-semibold text-slate-900">
                        {product.name}
                      </span>
                      <span className="block text-sm text-slate-500">
                        {product.audience}
                      </span>
                    </span>
                    <span className="text-right">
                      <span className="block font-semibold text-slate-900">
                        {formatMxn(product.priceMxn!)}
                      </span>
                      <span className="block text-xs text-slate-500">
                        {ui.oneTimePayment}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="container-shell py-16 sm:py-20">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            {home.principlesTitle}
          </h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-3">
            {home.principles.map((principle, index) => {
              const Icon = principleIcons[index] ?? Smartphone;
              return (
                <div key={principle.title}>
                  <dt>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-slate-900 ring-1 ring-slate-200">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-4 block text-base font-semibold text-slate-900">
                      {principle.title}
                    </span>
                  </dt>
                  <dd className="mt-2 text-[15px] leading-6 text-slate-600">
                    {principle.description}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className="container-shell py-16 sm:py-24">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
              {home.servicesTitle}
            </h2>
            <p className="mt-3 text-lg leading-8 text-slate-600">
              {home.servicesDescription}
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              href={getLocalizedHref(currentLocale, "/services")}
              variant="secondary"
              size="lg"
            >
              {home.servicesCta}
            </Button>
            <Button href={getLocalizedHref(currentLocale, "/contact")} size="lg">
              {home.heroSecondaryCta}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
