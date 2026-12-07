import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/site/page-header";
import { ProductCard } from "@/components/site/product-card";
import { getDictionary } from "@/data/dictionary";
import { getProducts } from "@/data/products";
import { buildPageMetadata } from "@/lib/metadata";
import { isValidLocale, type Locale } from "@/lib/i18n";

type ProductsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ProductsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const { productsPage } = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: productsPage.metaTitle,
    description: productsPage.metaDescription,
    path: "/products",
  });
}

export default async function ProductsPage({ params }: ProductsPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const { productsPage, ui } = getDictionary(currentLocale);
  const products = getProducts(currentLocale);

  return (
    <>
      <PageHeader
        title={productsPage.title}
        description={productsPage.description}
      />
      <section className="container-shell py-14 sm:py-20">
        <div className="grid gap-5 md:grid-cols-3">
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
    </>
  );
}
