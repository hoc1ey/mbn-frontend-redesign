"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import type { BannerItem } from "@/interfaces/inicio/interface-inicio";

interface BannersSliderProps {
  banners: BannerItem[];
}

export function BannersSlider({ banners }: BannersSliderProps) {
  const track = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);

  const scrollBy = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (isHovered.current) return;

      const el = track.current;
      if (!el) return;

      const maxScroll = el.scrollWidth - el.clientWidth;

      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: el.clientWidth * 0.85, behavior: "smooth" });
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  if (banners.length === 0) {
    return null;
  }

  return (
    <section
      className="torn-edge relative -mt-3 bg-offwhite py-16 md:py-20"
      onMouseEnter={() => (isHovered.current = true)}
      onMouseLeave={() => (isHovered.current = false)}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex items-end justify-between">
          <span className="font-lato text-xl font-black uppercase tracking-wider text-slate-ink md:text-4xl">
            Destacados
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Banner anterior"
              onClick={() => scrollBy(-1)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-sm border border-slate-ink/25 text-slate-ink transition-colors hover:bg-slate-ink hover:text-offwhite"
            >
              <LuChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Banner siguiente"
              onClick={() => scrollBy(1)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-sm border border-slate-ink/25 text-slate-ink transition-colors hover:bg-slate-ink hover:text-offwhite"
            >
              <LuChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto"
        >
          {banners.map((banner, index) => (
            <div
              key={banner.id}
              className="card-light w-[86vw] shrink-0 snap-center overflow-hidden sm:w-[70vw] md:w-[78%]"
            >
              <div className="relative aspect-[2/1] w-full">
                <Image
                  src={banner.foto}
                  alt={`Banner destacado MBN ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 86vw, (max-width: 768px) 70vw, 78vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
