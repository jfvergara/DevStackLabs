"use client";

import { useEffect } from "react";

import { defaultLocale, isValidLocale, localeCookieName } from "@/lib/i18n";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Sends visitors of a path without a language prefix (e.g. /products/x)
 * to the same page under their language (e.g. /es/products/x).
 */
export function RootRedirect({ path = "" }: { path?: string }) {
  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${localeCookieName}=`));
    const value = cookie?.split("=")[1];
    const locale = value && isValidLocale(value) ? value : defaultLocale;
    window.location.replace(`${basePath}/${locale}${path}`);
  }, [path]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <a
        href={`${basePath}/${defaultLocale}${path}`}
        className="text-sm text-slate-500 underline underline-offset-4"
      >
        DevStack Labs
      </a>
    </div>
  );
}
