"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LuArrowUpRight,
  LuNewspaper,
  LuPause,
  LuPlay,
  LuRadio,
  LuTv,
} from "react-icons/lu";
import { ArtistCardMini } from "@/components/artists/artista-card-mini";
import { BookingCardMini } from "@/components/booking/booking-card-mini";
import { SpecialEventMediaCard } from "@/components/home/special-event-media-card";
import { toYoutubeId } from "@/helpers/lanzamientos/helper-artista-texto";
import type {
  BookingPopularItem,
  EventoEspecialCard,
  LanzamientoDestacado,
  MediosMbn,
} from "@/interfaces/inicio/interface-inicio";
import { HERO_MEDIA_CONFIG } from "@/mocks/media/const-hero-media";

const SECTION_TITLE_CLASSES =
  "font-lato text-xl font-black uppercase tracking-wider text-offwhite md:text-4xl";

const SECTION_TITLE_STYLE = { WebkitTextStroke: "0.8px currentColor" };

const MEDIA_BUTTON_CLASSES =
  "eyebrow flex items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-crimson cursor-pointer";

interface HeroProps {
  lanzamientos: LanzamientoDestacado[];
  bookingPopular: BookingPopularItem[];
  medios: MediosMbn | null;
  eventoEspecial: EventoEspecialCard | null;
}

export function Hero({
  lanzamientos,
  bookingPopular,
  medios,
  eventoEspecial,
}: HeroProps) {
  const [isPlayingRadio, setIsPlayingRadio] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const tvVideoId =
    toYoutubeId(medios?.mbn_tv?.enlace_youtube ?? "") ||
    HERO_MEDIA_CONFIG.tv.youtubeVideoId;

  const radio = {
    name: medios?.mbn_radio?.titulo || HERO_MEDIA_CONFIG.radio.name,
    tag: HERO_MEDIA_CONFIG.radio.tag,
    note: medios?.mbn_radio?.descripcion || HERO_MEDIA_CONFIG.radio.note,
    logo: medios?.mbn_radio?.foto || HERO_MEDIA_CONFIG.radio.logo,
    streamUrl:
      medios?.mbn_radio?.link_streaming || HERO_MEDIA_CONFIG.radio.streamUrl,
    frequency: medios?.mbn_radio?.emisora || "Señal Online 90.1 FM",
  };

  const toggleRadio = () => {
    if (!audioRef.current) return;
    if (isPlayingRadio) {
      audioRef.current.pause();
      setIsPlayingRadio(false);
    } else {
      audioRef.current.play();
      setIsPlayingRadio(true);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-obsidian pb-16 pt-12 md:pt-16"
    >
      <div className="pointer-events-none absolute -left-32 top-40 size-[28rem] rounded-full bg-cobalt/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 size-[22rem] rounded-full bg-wine/20 blur-[120px]" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* 1. National artists marquee */}
        {lanzamientos.length > 0 ? (
          <div id="nacionales" className="mb-20">
            <div className="mb-8 flex flex-col items-center justify-center px-5 md:px-10">
              <span className={SECTION_TITLE_CLASSES} style={SECTION_TITLE_STYLE}>
                Lo Nuevo de MBN
              </span>
            </div>

            <div className="relative flex w-full overflow-hidden">
              <div className="animate-marquee gap-1 px-1">
                {[...lanzamientos, ...lanzamientos].map((artist, index) => (
                  <ArtistCardMini
                    key={`${artist.slug}-${index}`}
                    artist={artist}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* 2. MBN media grid */}
        <div className="mb-20">
          <div className="mb-10 px-5 text-center md:px-10">
            <span className={SECTION_TITLE_CLASSES} style={SECTION_TITLE_STYLE}>
              Medios MBN
            </span>
          </div>

          <div
            className={`grid gap-4 px-5 sm:grid-cols-2 md:px-10 ${
              eventoEspecial?.foto ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {/* MBN TV */}
            <div className="card-dark flex flex-col overflow-hidden rounded-sm p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="eyebrow bg-[#f51e45]/95 px-2 py-0.5 font-bold text-offwhite">
                  {HERO_MEDIA_CONFIG.tv.tag}
                </span>
                <LuTv className="size-4 text-offwhite" />
              </div>
              <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-black">
                <iframe
                  className="size-full"
                  src={`https://www.youtube.com/embed/${tvVideoId}?rel=0&modestbranding=1`}
                  title="MBN TV YouTube Broadcast"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="mt-3">
                <p className="display-xl text-lg text-offwhite">
                  {HERO_MEDIA_CONFIG.tv.name}
                </p>
                <p className="line-clamp-2 text-xs text-offwhite/60">
                  {HERO_MEDIA_CONFIG.tv.note}
                </p>
              </div>
            </div>

            {/* MBN Radio */}
            <div className="card-dark flex flex-col justify-between overflow-hidden rounded-sm p-5 text-center">
              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow flex items-center gap-1.5 bg-gold px-2 py-0.5 font-bold text-obsidian">
                    <span className="live-dot size-2 rounded-full bg-wine" />
                    {radio.tag}
                  </span>
                  <LuRadio className="size-4 text-offwhite/60" />
                </div>

                <div className="my-6 flex justify-center">
                  <Image
                    src={radio.logo ?? ""}
                    alt={radio.name}
                    width={512}
                    height={512}
                    className="h-20 w-auto object-contain drop-shadow-md"
                  />
                </div>

                <p className="font-lato text-sm font-bold uppercase tracking-wider text-offwhite">
                  {radio.frequency}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-offwhite/70">
                  {radio.note}
                </p>
              </div>

              <div className="mt-6 flex justify-center border-t border-offwhite/10 pt-5">
                <audio
                  ref={audioRef}
                  src={radio.streamUrl}
                  preload="none"
                />
                <button
                  type="button"
                  onClick={toggleRadio}
                  aria-label={
                    isPlayingRadio ? "Pausar Radio MBN" : "Reproducir Radio MBN"
                  }
                  className={MEDIA_BUTTON_CLASSES}
                >
                  {isPlayingRadio ? (
                    <>
                      <LuPause className="size-3.5 fill-current" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <LuPlay className="size-3.5 fill-current" />
                      Sintonizar
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* MBN News */}
            <div className="card-dark flex flex-col justify-between overflow-hidden rounded-sm p-5 text-center">
              <div>
                <div className="flex items-center justify-between">
                  <span className="eyebrow bg-gold px-2 py-0.5 font-bold text-obsidian">
                    {HERO_MEDIA_CONFIG.news.tag}
                  </span>
                  <LuNewspaper className="size-4 text-offwhite/60" />
                </div>

                <div className="my-6 flex justify-center">
                  <Image
                    src={HERO_MEDIA_CONFIG.news.logo ?? ""}
                    alt={HERO_MEDIA_CONFIG.news.name}
                    width={512}
                    height={512}
                    className="h-30 w-auto object-contain drop-shadow-md"
                  />
                </div>

                <p className="line-clamp-3 mt-2 text-xs leading-relaxed text-offwhite/70">
                  {HERO_MEDIA_CONFIG.news.note}
                </p>
              </div>

              <div className="mt-6 flex justify-center border-t border-offwhite/10 pt-5">
                <Link href={HERO_MEDIA_CONFIG.news.href ?? "/news"} className={MEDIA_BUTTON_CLASSES}>
                  Leer Más
                  <LuArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </div>

            {/* Evento especial (4.ª card, solo si está activo) */}
            {eventoEspecial?.foto ? (
              <SpecialEventMediaCard event={eventoEspecial} />
            ) : null}
          </div>
        </div>

        {/* 3. Booking marquee */}
        {bookingPopular.length > 0 ? (
          <div id="booking" className="mt-16">
            <div className="mb-8 flex flex-col items-center justify-center px-5 md:px-10">
              <span className={SECTION_TITLE_CLASSES} style={SECTION_TITLE_STYLE}>
                Booking MBN
              </span>
            </div>

            <div className="relative flex w-full overflow-hidden">
              <div className="animate-marquee-reverse gap-1 px-1">
                {[...bookingPopular, ...bookingPopular].map((booking, index) => (
                  <BookingCardMini
                    key={`${booking.slug}-${index}`}
                    booking={booking}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
