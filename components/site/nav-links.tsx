"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { stripLocaleFromPathname, getLocalizedHref, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  locale: Locale;
  items: { href: string; label: string }[];
  className?: string;
  linkClassName?: string;
  activeClassName?: string;
  onNavigate?: () => void;
};

export function isActivePath(pathname: string | null, href: string) {
  const current = stripLocaleFromPathname(pathname ?? "/").replace(/\/$/, "") || "/";
  return current === href || current.startsWith(`${href}/`);
}

export function NavLinks({
  locale,
  items,
  className,
  linkClassName,
  activeClassName,
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <div className={className}>
      {items.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={getLocalizedHref(locale, item.href)}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={cn(linkClassName, active && activeClassName)}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
