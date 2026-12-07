"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import type { Dictionary } from "@/data/dictionary";
import { getLocalizedHref, type Locale } from "@/lib/i18n";

import { buttonClasses } from "../ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { NavLinks } from "./nav-links";

type MobileNavProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function MobileNav({ locale, dictionary }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const { site } = dictionary;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? site.closeNavigationLabel : site.openNavigationLabel}
        onClick={() => setOpen((current) => !current)}
        className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-900"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open ? (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto border-t border-slate-200 bg-white"
        >
          <nav className="container-shell flex flex-col py-4">
            <NavLinks
              locale={locale}
              items={[{ href: "/", label: locale === "es" ? "Inicio" : "Home" }, ...site.nav]}
              className="flex flex-col"
              linkClassName="border-b border-slate-100 py-4 text-lg font-medium text-slate-700"
              activeClassName="text-slate-900"
              onNavigate={() => setOpen(false)}
            />
            <Link
              href={getLocalizedHref(locale, "/contact")}
              onClick={() => setOpen(false)}
              className={buttonClasses("primary", "lg", "mt-6 w-full")}
            >
              {site.contactCta}
            </Link>
            <LanguageSwitcher
              locale={locale}
              label={site.switchLanguageLabel}
              otherLanguageName={site.otherLanguageName}
              className="mt-4 self-center"
            />
          </nav>
        </div>
      ) : null}
    </div>
  );
}
