import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Dictionary } from "@/data/dictionary";
import type { Product } from "@/data/products";
import type { Locale } from "@/lib/i18n";
import { assetPath } from "@/lib/utils";

import { LocalPrice } from "./local-price";

type ProductCardProps = {
  product: Product;
  locale: Locale;
  labels: Dictionary["ui"];
};

export function ProductCard({
  product,
  locale,
  labels,
}: ProductCardProps) {
  return (
    <article className="group relative flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 hover:bg-slate-50/60">
      <div className="flex items-center gap-4">
        {product.iconPath ? (
          <Image
            src={assetPath(product.iconPath)}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 rounded-[14px] ring-1 ring-slate-900/5"
          />
        ) : null}
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            <Link
              href={product.productHref}
              className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none group-has-[:focus-visible]:outline"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-sm text-slate-500">
            {product.audience}
            {product.status !== "live" ? (
              <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                {labels.comingSoon}
              </span>
            ) : null}
          </p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-6 text-slate-600">
        {product.tagline}
      </p>
      <LocalPrice
        prices={product.prices}
        locale={locale}
        labels={labels}
        className="mt-5 border-t border-slate-100 pt-4"
      />
      <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-900">
        {labels.viewDetails}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </p>
    </article>
  );
}
