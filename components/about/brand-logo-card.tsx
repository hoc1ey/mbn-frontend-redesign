import Image from "next/image";

import { BRAND_LOGO } from "@/mocks/brand/const-brand-logo";

interface BrandLogoCardProps {
  src?: string | null;
  alt?: string;
}

export function BrandLogoCard({ src, alt }: BrandLogoCardProps) {
  return (
    <div className="sticky top-28 overflow-hidden rounded-3xl border border-offwhite/10 bg-surface-dark/60 p-6 shadow-2xl backdrop-blur-sm md:p-8">
      <Image
        src={src || BRAND_LOGO.src}
        alt={alt || BRAND_LOGO.alt}
        width={BRAND_LOGO.width}
        height={BRAND_LOGO.height}
        className="mx-auto aspect-square w-full max-w-[420px] rounded-2xl object-cover drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
        priority
      />
    </div>
  );
}
