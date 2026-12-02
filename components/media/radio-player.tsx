"use client";

import { LuPause, LuPlay } from "react-icons/lu";

type RadioPlayerVariant = "round" | "compact";

interface RadioPlayerProps {
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  isPlayable: boolean;
  onToggle: () => void;
  variant?: RadioPlayerVariant;
}

const COMPACT_CLASSES =
  "eyebrow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-crimson cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

export function RadioPlayer({
  isPlaying,
  isLoading,
  hasError,
  isPlayable,
  onToggle,
  variant = "round",
}: RadioPlayerProps) {
  const areIconsShown = !isPlayable || !isLoading;

  if (variant === "round") {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={isPlaying ? "Pausar señal en vivo" : "Escuchar señal en vivo"}
        disabled={!isPlayable}
        className="flex size-16 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f51e45] text-white shadow-md transition-transform hover:scale-105 hover:bg-crimson disabled:cursor-not-allowed disabled:opacity-50"
      >
        {areIconsShown ? (
          isPlaying ? (
            <LuPause className="size-7 fill-current" />
          ) : (
            <LuPlay className="ml-1 size-7 fill-current" />
          )
        ) : (
          <span
            aria-hidden="true"
            className="size-6 animate-spin rounded-full border-2 border-white/40 border-t-white"
          />
        )}
      </button>
    );
  }

  if (!isPlayable) {
    return (
      <button
        type="button"
        disabled
        title="Señal no disponible por ahora"
        className={COMPACT_CLASSES}
      >
        <LuPlay className="size-4 fill-current" />
        No disponible
      </button>
    );
  }

  if (hasError) {
    return (
      <button type="button" onClick={onToggle} className={COMPACT_CLASSES}>
        <LuPlay className="size-4 fill-current" />
        Reintentar
      </button>
    );
  }

  return (
    <button type="button" onClick={onToggle} className={COMPACT_CLASSES}>
      {areIconsShown ? (
        isPlaying ? (
          <LuPause className="size-4 fill-current" />
        ) : (
          <LuPlay className="size-4 fill-current" />
        )
      ) : (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
        />
      )}
      {isPlaying ? "Pausar" : "Sintonizar"}
    </button>
  );
}
