import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

type LegalPageProps = {
  title: string;
  meta?: string;
  backHref: string;
  backLabel: string;
  children: ReactNode;
};

export function LegalPage({
  title,
  meta,
  backHref,
  backLabel,
  children,
}: LegalPageProps) {
  return (
    <div className="container-shell py-14 sm:py-20">
      <article className="mx-auto max-w-2xl">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </Link>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        {meta ? <p className="mt-3 text-sm text-slate-500">{meta}</p> : null}
        <div className="mt-8 space-y-5 text-base leading-7 text-slate-700">
          {children}
        </div>
      </article>
    </div>
  );
}
