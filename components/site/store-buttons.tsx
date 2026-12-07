import { Download } from "lucide-react";

import type { Product } from "@/data/products";
import type { Dictionary } from "@/data/dictionary";

import { Button } from "../ui/button";

type StoreButtonsProps = {
  product: Product;
  labels: Dictionary["ui"];
  inverted?: boolean;
};

export function StoreButtons({ product, labels, inverted }: StoreButtonsProps) {
  if (product.status !== "live") {
    return (
      <p className="text-sm font-medium text-slate-500">{labels.comingSoon}</p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        href={product.demoHref}
        size="lg"
        variant={inverted ? "inverted" : "primary"}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        {labels.appStore}
      </Button>
      {product.playStoreHref ? (
        <Button
          href={product.playStoreHref}
          size="lg"
          variant={inverted ? "inverted" : "secondary"}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          {labels.googlePlay}
        </Button>
      ) : null}
    </div>
  );
}
