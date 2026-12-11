"use client";

import Image from "next/image";
import { FaPause, FaPlay } from "react-icons/fa6";
import { LuMusic2 } from "react-icons/lu";

import { getFormattedTime } from "@/helpers/player/helper-format-time";
import { useSongPlayer } from "@/hooks/player/hook-use-song-player";

interface SongPlayerProps {
  image: string;
  songName: string;
  artistName: string;
  audioUrl: string;
}

export function SongPlayer({
  image,
  songName,
  artistName,
  audioUrl,
}: SongPlayerProps) {
  const {
    audioRef,
    bars,
    togglePlay,
    isPlaying,
    currentTime,
    progressBarRef,
    handleSeek,
    progressPercentage,
    duration,
    toggleMute,
    volume,
    volumeIcon,
    handleVolumeChange,
  } = useSongPlayer();

  return (
    <div className="flex h-full flex-col gap-8 font-lato">
      <audio ref={audioRef} preload="metadata" src={audioUrl || undefined} />

      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
        <Image
          src={image}
          alt={`Portada de ${songName} de ${artistName}`}
          width={288}
          height={288}
          className="size-36 shrink-0 rounded-[20px] object-cover"
        />

        <div className="flex min-w-0 flex-1 flex-col items-center sm:items-start">
          <p className="text-lg text-offwhite/60">{artistName}</p>

          <h2 className="display-xl mt-1 max-w-full break-words text-4xl leading-tight tracking-[-0.03em] text-offwhite sm:text-5xl">
            {songName}
          </h2>

          <div className="flex h-12 items-end justify-center gap-1 pt-3 opacity-55 sm:justify-start">
            {bars.map((height, index) => (
              <span
                key={index}
                className={`w-1.5 rounded-full transition-all duration-150 ${
                  isPlaying ? "bg-[#f51e45]/70" : "bg-[#f51e45]/30"
                }`}
                style={{ height }}
              />
            ))}
          </div>
        </div>
      </div>

      {audioUrl ? (
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:justify-between">
          <button
            type="button"
            onClick={togglePlay}
            className="order-1 flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f51e45] text-white shadow-[0_10px_25px_rgba(245,30,69,0.28)] transition hover:scale-[1.03]"
            aria-label={isPlaying ? "Pausar canción" : "Reproducir canción"}
          >
            {isPlaying ? (
              <FaPause className="text-lg" />
            ) : (
              <FaPlay className="ml-1 text-lg" />
            )}
          </button>

          <div className="order-2 flex w-full min-w-0 max-w-xl items-center gap-4 lg:flex-1">
            <span className="w-[42px] shrink-0 text-center text-xs tracking-[0.2em] text-offwhite/60 lg:text-left">
              {getFormattedTime(currentTime)}
            </span>

            <div
              ref={progressBarRef}
              onPointerDown={handleSeek}
              className="relative h-2 flex-1 cursor-pointer touch-none rounded-full bg-offwhite/15"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              aria-valuetext={`${getFormattedTime(currentTime)} de ${getFormattedTime(duration)}`}
              aria-label="Barra de progreso"
            >
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-[#f51e45]"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <span className="w-[42px] shrink-0 text-center text-xs tracking-[0.2em] text-offwhite/60 lg:text-right">
              {getFormattedTime(duration)}
            </span>
          </div>

          <div className="order-3 flex w-full max-w-xs items-center justify-center gap-3 lg:w-auto lg:max-w-none">
            <button
              type="button"
              onClick={toggleMute}
              className="cursor-pointer text-offwhite/60 transition hover:text-offwhite"
              aria-label={volume === 0 ? "Activar sonido" : "Silenciar"}
            >
              {volumeIcon}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={volume}
              onChange={(event) => handleVolumeChange(Number(event.target.value))}
              className="h-1.5 w-36 cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:h-0 [&::-moz-range-thumb]:w-0 [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:h-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none"
              style={{
                background: `linear-gradient(to right, #f51e45 0%, #f51e45 ${volume}%, rgba(255,255,255,0.15) ${volume}%, rgba(255,255,255,0.15) 100%)`,
              }}
              aria-label="Control de volumen"
            />
          </div>
        </div>
      ) : (
        <p className="flex items-center justify-center gap-2 border-t border-offwhite/10 pt-5 text-xs text-offwhite/50 sm:justify-start">
          <LuMusic2 className="size-4 text-[#f51e45]" />
          Audio de referencia disponible próximamente.
        </p>
      )}
    </div>
  );
}
