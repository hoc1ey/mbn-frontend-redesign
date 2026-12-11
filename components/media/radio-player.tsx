"use client";

import { LuPause, LuPlay } from "react-icons/lu";

interface RadioPlayerProps {
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  isPlayable: boolean;
  onToggle: () => void;
}

const COMPACT_CLASSES =
  "eyebrow inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-crimson cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

export function RadioPlayer({
  isPlaying,
  isLoading,
  hasError,
  isPlayable,
  onToggle,
}: RadioPlayerProps) {
  const areIconsShown = !isPlayable || !isLoading;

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
