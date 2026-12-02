"use client";

import Image from "next/image";
import { FaPause, FaPlay } from "react-icons/fa";

import {
  formatAudioTime,
  useAudioPlayer,
} from "@/hooks/lanzamientos/hook-use-audio-player";
import { LuMusic2 } from "react-icons/lu";

interface ArtistaPlayerAudioProps {
  image: string;
  nombre: string;
  cancion: string;
  audioUrl: string;
}

export function ArtistaPlayerAudio({
  image,
  nombre,
  cancion,
  audioUrl,
}: ArtistaPlayerAudioProps) {
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    handleSeek,
  } = useAudioPlayer();

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-offwhite/75 bg-black/40 p-6 shadow-sm lg:col-span-5">
      <div className="flex items-center gap-4">
        <Image
          src={image}
          alt={`Portada de ${cancion} de ${nombre}`}
          width={80}
          height={80}
          className="size-20 shrink-0 rounded-lg border border-offwhite/5 object-cover shadow-xs"
        />
        <div className="min-w-0">
          <span className="eyebrow block truncate text-[15px] font-bold text-gold">
            {nombre}
          </span>
          <h3 className="display-xl mt-1 truncate text-2xl text-offwhite">
            {cancion}
          </h3>
        </div>
      </div>

      {audioUrl && (
        <div className="mt-6 border-t border-offwhite/10 pt-5">
          <audio ref={audioRef} src={audioUrl} preload="metadata" />

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={togglePlay}
              className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f51e45] text-white shadow-md transition-transform hover:scale-105"
              aria-label={isPlaying ? "Pausar audio" : "Reproducir audio"}
            >
              {isPlaying ? (
                <FaPause className="size-5" />
              ) : (
                <FaPlay className="ml-0.5 size-5" />
              )}
            </button>

            <div className="flex-1">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Progreso del audio"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-offwhite/20 accent-[#f51e45]"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-semibold text-offwhite/60">
                <span>{formatAudioTime(currentTime)}</span>
                <span>{formatAudioTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {!audioUrl && (
        <p className="mt-6 flex items-center gap-2 border-t border-offwhite/10 pt-5 text-xs text-offwhite/50">
          <LuMusic2 className="size-4 text-[#f51e45]" />
          Audio de referencia disponible próximamente.
        </p>
      )}
    </div>
  );
}
