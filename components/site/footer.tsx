import Link from "next/link";

import type { Dictionary } from "@/data/dictionary";
import { getProducts } from "@/data/products";
import { getLocalizedHref, type Locale } from "@/lib/i18n";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

type FooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const linkClass = "text-sm text-slate-600 hover:text-slate-900";

export function Footer({ locale, dictionary }: FooterProps) {
  const { site } = dictionary;
  const products = getProducts(locale);

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-shell grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Logo href={getLocalizedHref(locale, "/")} />
          <p className="mt-4 text-sm leading-6 text-slate-600">
            {site.footerTagline}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            {site.footerProducts}
          </h2>
          <ul className="mt-4 space-y-3">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={product.productHref} className={linkClass}>
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            {site.footerCompany}
          </h2>
          <ul className="mt-4 space-y-3">
            {site.nav
              .filter((item) => item.href !== "/products")
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={getLocalizedHref(locale, item.href)}
                    className={linkClass}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link
                href={getLocalizedHref(locale, "/contact")}
                className={linkClass}
              >
                {site.contactCta}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            {site.footerContact}
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={`mailto:${site.contactEmail}`} className={`${linkClass} break-words`}>
                {site.contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="container-shell flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} DevStack Labs. {site.footerRights}
          </p>
          <LanguageSwitcher
            locale={locale}
            label={site.switchLanguageLabel}
            otherLanguageName={site.otherLanguageName}
            className="-ml-2 sm:ml-0"
          />
        </div>
      </div>
    </footer>
  );
}
