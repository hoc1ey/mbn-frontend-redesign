"use client";

import Image from "next/image";
import { LuRadio } from "react-icons/lu";

import { RadioLivePlayer } from "@/components/media/radio-live-player";
import type { RadioStation } from "@/interfaces/radio/interface-radio-station";

export function RadioLiveCard({ station }: { station: RadioStation }) {
  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-offwhite/10 bg-black/40 py-6 px-3 shadow-sm transition-all duration-300 hover:border-[#f51e45] hover:shadow-[0_8px_30px_rgb(245,30,69,0.15)] md:p-8">
      <div>
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
          <div className="relative size-32 shrink-0 overflow-hidden rounded-xl border border-offwhite/5 shadow-md">
            <Image
              src={station.image}
              alt={station.alt}
              fill
              sizes="128px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-obsidian/20" />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="eyebrow flex items-center gap-1.5 rounded-sm bg-[#f51e45] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-sm">
                <span className="size-1.5 animate-pulse rounded-full bg-white" />
                En Vivo
              </span>
              <LuRadio className="size-4 text-offwhite/40" />
            </div>

            <h2 className="font-lato mt-4 text-3xl font-bold uppercase tracking-wide text-offwhite transition-colors group-hover:text-[#f51e45]">
              {station.name}
            </h2>
            <p className="font-lato mt-1 text-sm font-semibold uppercase tracking-widest text-offwhite/70">
              {station.frequency}
            </p>
          </div>
        </div>

        <p className="font-lato mt-3 text-sm leading-relaxed text-offwhite/60 md:text-base">
          {station.description}
        </p>
      </div>

      <div className="mt-3 border-t border-offwhite/10 pt-3">
        <RadioLivePlayer streamUrl={station.streamUrl} title={station.name} />
      </div>
    </div>
  );
}
