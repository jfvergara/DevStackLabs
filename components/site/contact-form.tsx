"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/data/dictionary";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
};

function validate(
  values: FormState,
  copy: Dictionary["contact"]["form"]["errors"]
): FormErrors {
  const next: FormErrors = {};
  if (!values.name.trim()) next.name = copy.name;
  if (!values.email.trim()) {
    next.email = copy.emailRequired;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    next.email = copy.emailInvalid;
  }
  if (!values.message.trim()) next.message = copy.messageRequired;
  return next;
}

type ContactFormProps = {
  copy: Dictionary["contact"]["form"];
  recipientEmail: string;
};

export function ContactForm({ copy, recipientEmail }: ContactFormProps) {
  const [values, setValues] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  const [submitErrors, setSubmitErrors] = useState<FormErrors>({});

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setSubmitted(false);
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value?.trim() ?? "";
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value?.trim() ?? "";
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value?.trim() ?? "";
    const submitValues = { name, email, message };
    const errors = validate(submitValues, copy.errors);
    setValues(submitValues);
    setSubmitErrors(errors);
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailto = `mailto:${recipientEmail}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setValues(initialState);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      suppressHydrationWarning
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-900">
            {copy.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={submitted && !!submitErrors.name}
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder={copy.placeholders.name}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
          {submitted && submitErrors.name ? (
            <p className="mt-1.5 text-sm text-red-600">{submitErrors.name}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-900">
            {copy.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={submitted && !!submitErrors.email}
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder={copy.placeholders.email}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
          {submitted && submitErrors.email ? (
            <p className="mt-1.5 text-sm text-red-600">{submitErrors.email}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-900">
            {copy.message}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            aria-invalid={submitted && !!submitErrors.message}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder={copy.placeholders.message}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
          {submitted && submitErrors.message ? (
            <p className="mt-1.5 text-sm text-red-600">{submitErrors.message}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-6">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          {copy.submit}
        </Button>
      </div>
      {submitted && Object.keys(submitErrors).length === 0 ? (
        <p className="mt-4 text-sm text-emerald-700">{copy.success}</p>
      ) : null}
    </form>
  );
}
