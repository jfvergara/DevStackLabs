import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Product } from "@/data/products";
import { assetPath, formatMxn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  viewDetailsLabel: string;
  comingSoonLabel: string;
  oneTimeLabel: string;
};

export function ProductCard({
  product,
  viewDetailsLabel,
  comingSoonLabel,
  oneTimeLabel,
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
          <p className="text-sm text-slate-500">{product.audience}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-6 text-slate-600">
        {product.tagline}
      </p>
      {product.priceMxn ? (
        <p className="mt-5 flex items-baseline gap-2 border-t border-slate-100 pt-4">
          <span className="text-lg font-semibold text-slate-900">
            {formatMxn(product.priceMxn)}
          </span>
          <span className="text-sm text-slate-500">{oneTimeLabel}</span>
        </p>
      ) : null}
      <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-900">
        {product.status === "live" ? viewDetailsLabel : comingSoonLabel}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </p>
    </article>
  );
}
