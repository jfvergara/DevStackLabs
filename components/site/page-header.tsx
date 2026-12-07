import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="container-shell py-14 sm:py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
