import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Prefix basePath for static export (e.g. GitHub Pages under /RepoName/). */
export function assetPath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!base || !path.startsWith("/")) return path;
  return `${base}${path}`;
}

/** Formats a peso amount as "$249 MXN". */
export function formatMxn(amount: number): string {
  return `$${amount.toLocaleString("es-MX")} MXN`;
}
