"use client";

import Image from "next/image";
import { LuExternalLink } from "react-icons/lu";

import { RadioPlayer } from "@/components/media/radio-player";
import { useStream } from "@/hooks/media/hook-use-stream";
import type { RadioStation } from "@/interfaces/radio/interface-radio-station";

export function RadioCardSecundaria({ station }: { station: RadioStation }) {
  const { isPlaying, isLoading, hasError, isPlayable, togglePlay } = useStream(
    station.streamUrl,
  );

  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-offwhite/10 bg-black/40 p-5 shadow-sm transition-all duration-300 hover:border-gold sm:items-stretch sm:flex-row">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-xl border border-offwhite/5">
        <Image
          src={station.image}
          alt={station.alt}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center text-center sm:text-left">
        <h3 className="font-lato text-xl font-bold uppercase tracking-wider text-offwhite">
          {station.name}
        </h3>
        {station.schedule && (
          <p className="font-lato mt-1 text-[11px] font-semibold uppercase tracking-widest text-offwhite/60">
            {station.schedule}
          </p>
        )}

        <div className="mt-4">
          {station.externalUrl ? (
            <a
              href={station.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center justify-center gap-2 rounded-sm bg-[#ff0000] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-red-700"
            >
              <LuExternalLink className="size-4" />
              Ver Canal
            </a>
          ) : (
            <RadioPlayer
              isPlaying={isPlaying}
              isLoading={isLoading}
              hasError={hasError}
              isPlayable={isPlayable}
              onToggle={togglePlay}
              variant="compact"
            />
          )}
        </div>
      </div>
    </div>
  );
}
