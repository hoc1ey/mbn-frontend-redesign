"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

let activeStream: HTMLAudioElement | null = null;

interface UseStreamReturn {
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  isPlayable: boolean;
  isMuted: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
}

export function useStream(streamUrl?: string): UseStreamReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio();
    audio.preload = "none";
    audioRef.current = audio;
    return audio;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    return () => {
      audio.pause();
      if (activeStream === audio) {
        activeStream = null;
      }
    };
  }, []);

  const togglePlay = useCallback(() => {
    if (!streamUrl) return;
    setHasError(false);
    const audio = ensureAudio();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setIsLoading(false);
      return;
    }

    if (activeStream && activeStream !== audio) {
      activeStream.pause();
    }
    activeStream = audio;

    if (!audio.getAttribute("src")) {
      audio.setAttribute("src", streamUrl);
    }

    setIsLoading(true);
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      })
      .catch(() => {
        setIsPlaying(false);
        setIsLoading(false);
        setHasError(true);
        toast.error("La señal no está disponible en este momento.");
      });
  }, [ensureAudio, isPlaying, streamUrl]);

  const toggleMute = useCallback(() => {
    const audio = ensureAudio();
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [ensureAudio]);

  return {
    isPlaying,
    isLoading,
    hasError,
    isPlayable: Boolean(streamUrl),
    isMuted,
    togglePlay,
    toggleMute,
  };
}
