import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("h-8 w-8 shrink-0", className)}
    >
      <rect width="64" height="64" rx="14" fill="#0F172A" />
      <path
        d="M19 17H32C40.284 17 47 23.716 47 32C47 40.284 40.284 47 32 47H19V17Z"
        fill="#FFFFFF"
      />
      <path
        d="M26 24H31.5C35.918 24 39.5 27.582 39.5 32C39.5 36.418 35.918 40 31.5 40H26V24Z"
        fill="#0F172A"
      />
    </svg>
  );
}

export function Logo({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
    >
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight text-slate-900">
        DevStack Labs
      </span>
    </Link>
  );
}
