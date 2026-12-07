import Image from "next/image";

import { assetPath, cn } from "@/lib/utils";

type PhoneShotProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

/** An app screenshot framed like a phone screen. Images are 473 x 1024. */
export function PhoneShot({ src, alt, className, priority }: PhoneShotProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[1.6rem] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06),0_12px_32px_-8px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/10",
        className,
      )}
    >
      <Image
        src={assetPath(src)}
        alt={alt}
        width={473}
        height={1024}
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
