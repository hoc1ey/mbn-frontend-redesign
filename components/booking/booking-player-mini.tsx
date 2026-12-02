"use client";

import { FaPlay, FaPause } from "react-icons/fa";

import {
  formatAudioTime,
  useAudioMini,
} from "@/hooks/booking/hook-use-audio-mini";

interface BookingPlayerMiniProps {
  title: string;
  audioUrl: string;
}

export function BookingPlayerMini({ title, audioUrl }: BookingPlayerMiniProps) {
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    handleSeek,
  } = useAudioMini();

  return (
    <div className="flex flex-col justify-between rounded-xl border border-offwhite/10 bg-black/40 p-4 shadow-sm font-lato">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      <span className="display-xl truncate text-sm font-bold uppercase tracking-wider text-offwhite">
        {title}
      </span>

      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f51e45] text-white shadow-sm transition-transform hover:scale-105"
          aria-label={isPlaying ? `Pausar ${title}` : `Reproducir ${title}`}
        >
          {isPlaying ? <FaPause className="size-4" /> : <FaPlay className="ml-0.5 size-4" />}
        </button>

        <div className="flex-1">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            aria-label={`Progreso de ${title}`}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-offwhite/20 accent-[#f51e45]"
          />
          <div className="mt-1 flex justify-between text-[10px] font-semibold text-offwhite/60">
            <span>{formatAudioTime(currentTime)}</span>
            <span>{formatAudioTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
