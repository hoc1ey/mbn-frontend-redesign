"use client";

import Image from "next/image";
import { LuActivity, LuRadio } from "react-icons/lu";

import { RadioPlayer } from "@/components/media/radio-player";
import { useStream } from "@/hooks/media/hook-use-stream";
import type { RadioStation } from "@/interfaces/radio/interface-radio-station";

const EQUALIZER_BARS = 24;

function barHeight(index: number, isPlaying: boolean) {
  return isPlaying ? 20 + ((index * 37) % 80) : 20;
}

export function RadioLiveCard({ station }: { station: RadioStation }) {
  const { isPlaying, isLoading, hasError, isPlayable, togglePlay } = useStream(
    station.streamUrl,
  );

  const statusText = hasError
    ? "Señal no disponible"
    : isLoading
      ? "Conectando..."
      : isPlaying
        ? "Transmitiendo..."
        : "Listo para sintonizar";

  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-offwhite/10 bg-black/40 p-6 shadow-sm transition-all duration-300 hover:border-[#f51e45] hover:shadow-[0_8px_30px_rgb(245,30,69,0.15)] md:p-8">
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

        <p className="font-lato mt-6 text-sm leading-relaxed text-offwhite/60 md:text-base">
          {station.description}
        </p>
      </div>

      <div className="mt-8 flex flex-col items-center gap-5 border-t border-offwhite/10 pt-6 sm:flex-row">
        <RadioPlayer
          isPlaying={isPlaying}
          isLoading={isLoading}
          hasError={hasError}
          isPlayable={isPlayable}
          onToggle={togglePlay}
          variant="round"
        />

        <div className="flex w-full flex-1 flex-col">
          <div className="flex items-center justify-between">
            <span className="font-lato text-xs font-bold uppercase tracking-widest text-offwhite/90">
              {statusText}
            </span>
            {isPlaying && (
              <LuActivity className="size-5 animate-pulse text-[#f51e45]" />
            )}
          </div>

          <div className="mt-3 flex h-5 items-end gap-1 overflow-hidden">
            {Array.from({ length: EQUALIZER_BARS }).map((_, index) => (
              <div
                key={index}
                className={`w-full rounded-t-sm ${
                  isPlaying ? "animate-pulse bg-[#f51e45]/70" : "bg-offwhite/20"
                }`}
                style={{
                  height: `${barHeight(index, isPlaying)}%`,
                  animationDelay: `${(index % 10) * 0.12}s`,
                  transition: "height 0.2s ease",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
