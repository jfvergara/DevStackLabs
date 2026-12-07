import type { Dictionary } from "@/data/dictionary";
import { getLocalizedHref, type Locale } from "@/lib/i18n";

import { Button } from "../ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";
import { NavLinks } from "./nav-links";

type HeaderProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Header({ locale, dictionary }: HeaderProps) {
  const { site } = dictionary;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="container-shell flex h-16 items-center justify-between gap-6">
        <Logo href={getLocalizedHref(locale, "/")} />

        <nav aria-label={locale === "es" ? "Principal" : "Main"} className="hidden md:block">
          <NavLinks
            locale={locale}
            items={site.nav}
            className="flex items-center gap-1"
            linkClassName="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900"
            activeClassName="text-slate-900"
          />
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher
            locale={locale}
            label={site.switchLanguageLabel}
            otherLanguageName={site.otherLanguageName}
          />
          <Button href={getLocalizedHref(locale, "/contact")} size="sm">
            {site.contactCta}
          </Button>
        </div>

        <MobileNav locale={locale} dictionary={dictionary} />
      </div>
    </header>
  );
}
