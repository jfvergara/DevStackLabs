import { Button } from "../ui/button";

type CtaSectionProps = {
  title: string;
  description: string;
  label: string;
  href: string;
};

/** Dark closing band used at the bottom of pages. */
export function CtaSection({ title, description, label, href }: CtaSectionProps) {
  return (
    <section className="container-shell py-16 sm:py-20">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 px-6 py-10 sm:px-10 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-300">{description}</p>
        </div>
        <Button href={href} variant="inverted" size="lg" className="shrink-0">
          {label}
        </Button>
      </div>
    </section>
  );
}
