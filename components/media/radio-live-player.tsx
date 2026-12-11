"use client";

import {
  FaPause,
  FaPlay,
  FaVolumeHigh,
  FaVolumeXmark,
} from "react-icons/fa6";
import { IoShareSocial } from "react-icons/io5";
import { toast } from "sonner";

import { RADIO_LIVE_STREAM_URL } from "@/consts/media/const-radio";
import { useStream } from "@/hooks/media/hook-use-stream";

interface RadioLivePlayerProps {
  streamUrl?: string;
  title?: string;
}

function resolveStreamUrl(streamUrl?: string) {
  const url = streamUrl?.trim() || RADIO_LIVE_STREAM_URL;
  // El sitio se sirve por HTTPS; un stream HTTP queda bloqueado como mixed content.
  return url.replace(/^http:\/\//i, "https://");
}

export function RadioLivePlayer({
  streamUrl,
  title = "MBN Radio",
}: RadioLivePlayerProps) {
  const resolvedStreamUrl = resolveStreamUrl(streamUrl);
  const {
    isPlaying,
    isLoading,
    hasError,
    isPlayable,
    isMuted,
    togglePlay,
    toggleMute,
  } = useStream(resolvedStreamUrl);

  const handleShare = async () => {
    const shareData = {
      title,
      text: `Escucha ${title} en vivo`,
      url: resolvedStreamUrl,
    };

    try {
      if (typeof navigator.share === "function") {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard.writeText(resolvedStreamUrl);
      toast.success("Enlace de la radio copiado al portapapeles.");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      console.error("No se pudo compartir la radio:", error);
      toast.error("No se pudo compartir la radio.");
    }
  };

  const statusText = hasError
    ? "Señal no disponible"
    : isLoading
      ? "Conectando..."
      : isPlaying
        ? "Transmitiendo en vivo"
        : "Radio en vivo";

  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-3xl bg-black px-5 py-3 md:px-8">
      <div className="flex items-center gap-3">
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f51e45] opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-[#f51e45]" />
        </span>

        <span className="text-sm font-medium uppercase tracking-[0.18em] text-white md:text-base">
          Live
        </span>

        <span className="sr-only" role="status">
          {statusText}
        </span>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Activar volumen" : "Silenciar"}
          aria-pressed={isMuted}
          className="flex cursor-pointer items-center justify-center text-white transition-transform duration-200 hover:scale-110"
        >
          {isMuted ? (
            <FaVolumeXmark className="text-[20px] md:text-[24px]" />
          ) : (
            <FaVolumeHigh className="text-[20px] md:text-[24px]" />
          )}
        </button>

        <button
          type="button"
          onClick={togglePlay}
          disabled={!isPlayable || isLoading}
          aria-label={isPlaying ? "Pausar radio" : "Reproducir radio"}
          className="flex cursor-pointer items-center justify-center text-white transition-transform duration-200 hover:scale-110 disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100"
        >
          {isLoading ? (
            <span
              aria-hidden="true"
              className="size-[30px] animate-spin rounded-full border-2 border-white/30 border-t-white md:size-[42px]"
            />
          ) : isPlaying ? (
            <FaPause className="text-[30px] md:text-[42px]" />
          ) : (
            <FaPlay className="text-[30px] md:text-[42px]" />
          )}
        </button>

        <button
          type="button"
          onClick={handleShare}
          aria-label="Compartir radio"
          className="flex cursor-pointer items-center justify-center text-white transition-transform duration-200 hover:scale-110"
        >
          <IoShareSocial className="text-[24px] md:text-[28px]" />
        </button>
      </div>
    </div>
  );
}
