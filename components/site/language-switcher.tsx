"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  otherLanguageName: string;
  className?: string;
};

/** Links to the same page in the other language. */
export function LanguageSwitcher({
  locale,
  label,
  otherLanguageName,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const target = locales.find((item) => item !== locale) ?? locale;
  const segments = pathname.split("/");
  segments[1] = target;
  const href = segments.join("/") || `/${target}`;

  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-slate-600 hover:text-slate-900",
        className,
      )}
    >
      <Globe className="h-4 w-4" aria-hidden="true" />
      {otherLanguageName}
    </Link>
  );
}
