import type { Metadata } from "next";
import { LifeBuoy, Mail } from "lucide-react";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/site/contact-form";
import { getDictionary } from "@/data/dictionary";
import { buildPageMetadata } from "@/lib/metadata";
import { isValidLocale, type Locale } from "@/lib/i18n";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const { contact } = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: contact.metaTitle,
    description: contact.metaDescription,
    path: "/contact",
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const { contact, site } = getDictionary(locale as Locale);

  return (
    <section className="bg-slate-50">
      <div className="container-shell grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.2fr]">
        <div className="max-w-md">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {contact.title}
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            {contact.description}
          </p>

          <dl className="mt-10 space-y-8">
            <div className="flex gap-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-slate-900">{contact.emailLabel}</dt>
                <dd className="mt-1 text-[15px] text-slate-600">
                  {contact.emailNote}
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="mt-1 block break-words font-medium text-slate-900 underline underline-offset-4"
                  >
                    {site.contactEmail}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-slate-900" aria-hidden="true" />
              <div>
                <dt className="font-semibold text-slate-900">{contact.supportTitle}</dt>
                <dd className="mt-1 text-[15px] leading-6 text-slate-600">
                  {contact.supportDescription}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <ContactForm copy={contact.form} recipientEmail={site.contactEmail} />
      </div>
    </section>
  );
}
