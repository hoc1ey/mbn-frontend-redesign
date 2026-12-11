"use client";

import {
  createElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode, RefObject } from "react";
import { LuVolume1, LuVolume2, LuVolumeX } from "react-icons/lu";

const INITIAL_BARS = [
  "16px",
  "28px",
  "12px",
  "34px",
  "20px",
  "26px",
  "14px",
  "32px",
  "18px",
  "24px",
  "30px",
  "22px",
];

function createBarHeight(): string {
  return `${Math.floor(Math.random() * 26) + 8}px`;
}

interface UseSongPlayerReturn {
  audioRef: RefObject<HTMLAudioElement | null>;
  bars: string[];
  togglePlay: () => void;
  isPlaying: boolean;
  currentTime: number;
  progressBarRef: RefObject<HTMLDivElement | null>;
  handleSeek: (event: ReactPointerEvent<HTMLDivElement>) => void;
  progressPercentage: number;
  duration: number;
  toggleMute: () => void;
  volume: number;
  volumeIcon: ReactNode;
  handleVolumeChange: (value: number) => void;
}

export function useSongPlayer(): UseSongPlayerReturn {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const lastVolumeRef = useRef(1);
  const seekCleanupRef = useRef<() => void>(() => {});

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [bars, setBars] = useState<string[]>(INITIAL_BARS);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncDuration = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      setBars((previous) => previous.map(() => createBarHeight()));
    }, 160);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    return () => seekCleanupRef.current();
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, []);

  const seekToPosition = useCallback((clientX: number) => {
    const bar = progressBarRef.current;
    const audio = audioRef.current;
    if (!bar || !audio) return;

    const total = audio.duration;
    if (!Number.isFinite(total) || total <= 0) return;

    const rect = bar.getBoundingClientRect();
    if (rect.width <= 0) return;

    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const nextTime = ratio * total;

    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const handleSeek = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      seekToPosition(event.clientX);

      const handlePointerMove = (moveEvent: PointerEvent) => {
        seekToPosition(moveEvent.clientX);
      };

      const stopDragging = () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", stopDragging);
        window.removeEventListener("pointercancel", stopDragging);
        seekCleanupRef.current = () => {};
      };

      seekCleanupRef.current();
      seekCleanupRef.current = stopDragging;

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", stopDragging);
      window.addEventListener("pointercancel", stopDragging);
    },
    [seekToPosition],
  );

  const toggleMute = useCallback(() => {
    setVolume((current) => {
      if (current === 0) return Math.round(lastVolumeRef.current * 100) || 100;

      lastVolumeRef.current = current / 100;
      return 0;
    });
  }, []);

  const handleVolumeChange = useCallback((value: number) => {
    if (!Number.isFinite(value)) return;

    const nextVolume = Math.min(100, Math.max(0, Math.round(value)));
    if (nextVolume > 0) lastVolumeRef.current = nextVolume / 100;

    setVolume(nextVolume);
  }, []);

  const progressPercentage =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const VolumeIcon = volume === 0 ? LuVolumeX : volume < 50 ? LuVolume1 : LuVolume2;
  const volumeIcon = createElement(VolumeIcon, {
    className: "size-5",
    "aria-hidden": true,
  });

  return {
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
  };
}
