"use client";

import { useSyncExternalStore } from "react";

import type { Dictionary } from "@/data/dictionary";
import { fill } from "@/data/dictionary";
import { detectCountry } from "@/lib/country";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LocalPriceProps = {
  prices?: Record<string, string>;
  locale: Locale;
  labels: Dictionary["ui"];
  /** inline: price and label on one line. stacked: label below. large: hero size with country note. */
  variant?: "inline" | "stacked" | "large";
  className?: string;
};

const noopSubscribe = () => () => {};

/**
 * Shows the App Store price for the visitor's country. Static HTML and
 * unknown countries get "One-time payment" without a number, so a wrong
 * price is never shown.
 */
export function LocalPrice({
  prices,
  locale,
  labels,
  variant = "inline",
  className,
}: LocalPriceProps) {
  const country = useSyncExternalStore(noopSubscribe, detectCountry, () => null);
  const price = country ? prices?.[country] : undefined;

  const main = price ?? labels.oneTimeTitle;
  const sub = price ? labels.oneTimePayment : labels.noSubscription;

  if (variant === "large") {
    let countryName = country?.toUpperCase() ?? "";
    try {
      countryName =
        new Intl.DisplayNames([locale], { type: "region" }).of(countryName) ??
        countryName;
    } catch {
      // Keep the code.
    }
    return (
      <div className={className} data-local-price={country ?? ""}>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            {main}
          </span>
          <span className="text-base font-medium text-slate-600">{sub}</span>
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {price ? fill(labels.priceIn, { country: countryName }) : labels.priceFallback}
        </p>
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <span className={cn("text-right", className)} data-local-price={country ?? ""}>
        <span className="block font-semibold text-slate-900">{main}</span>
        <span className="block text-xs text-slate-500">{sub}</span>
      </span>
    );
  }

  return (
    <p className={cn("flex items-baseline gap-2", className)} data-local-price={country ?? ""}>
      <span className="text-lg font-semibold text-slate-900">{main}</span>
      <span className="text-sm text-slate-500">{sub}</span>
    </p>
  );
}
