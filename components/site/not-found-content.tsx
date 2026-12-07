import { Button } from "@/components/ui/button";
import { getDictionary } from "@/data/dictionary";
import { defaultLocale } from "@/lib/i18n";

export function NotFoundContent() {
  const locale = defaultLocale;
  const { notFound } = getDictionary(locale);

  return (
    <div className="container-shell flex min-h-[60vh] items-center py-16">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-slate-500">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {notFound.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          {notFound.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`/${locale}`}>{notFound.homeLabel}</Button>
          <Button href={`/${locale}/products`} variant="secondary">
            {notFound.productsLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
