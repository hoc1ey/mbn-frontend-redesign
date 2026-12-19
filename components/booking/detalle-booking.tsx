import Image from "next/image";
import Link from "next/link";
import { LuHeadphones, LuMapPin, LuTag } from "react-icons/lu";

import { CtaWhatsapp } from "@/components/booking/cta-whatsapp";
import { PageHeading } from "@/components/common/page-heading";
import { SongPlayer } from "@/components/common/song-player";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";
import type { BookingDetalle } from "@/interfaces/booking/interface-booking";

interface DetalleBookingProps {
  booking: BookingDetalle;
}

export function DetalleBooking({ booking }: DetalleBookingProps) {
  const canonicalUrl = `${SITE_URL}/booking/${booking.slug}`;
  const ubicacion = [booking.ciudad, booking.pais].filter(Boolean).join(" · ");

  const tracks = [
    booking.cancion_1
      ? { audioUrl: booking.cancion_1, title: booking.titulo_cancion_1 ?? "Canción 01" }
      : null,
    booking.cancion_2
      ? { audioUrl: booking.cancion_2, title: booking.titulo_cancion_2 ?? "Canción 02" }
      : null,
  ].filter((track): track is { audioUrl: string; title: string } => Boolean(track));

  const parrafos = booking.acerca_del_artista
    .split(/\n{2,}|\n/)
    .map((parrafo) => parrafo.trim())
    .filter(Boolean);

  const musicGroupJsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: booking.nombre,
    image: booking.foto_perfil,
    genre: booking.genero_musica_artista,
    url: canonicalUrl,
    ...(ubicacion && {
      homeLocation: {
        "@type": "Place",
        address: ubicacion,
      },
    }),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Booking",
        item: `${SITE_URL}/booking`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: booking.nombre,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-8 md:px-10 md:pt-10">
        {/* Fila 1: Imagen + Datos y Reproductores */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-offwhite/10 bg-black/40 p-2 shadow-md">
              <Image
                src={booking.foto_perfil}
                alt={`Foto de perfil de ${booking.nombre}, artista de booking de MBN`}
                width={768}
                height={768}
                priority
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-lato">
                <span className="eyebrow rounded-sm bg-[#f51e45] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
                  Roster Exclusivo
                </span>
                {booking.genero_musica_artista && (
                  <span className="eyebrow flex items-center gap-1 text-[10px] text-offwhite/70">
                    <LuTag className="size-3 text-[#f51e45]" />
                    {booking.genero_musica_artista}
                  </span>
                )}
                {ubicacion && (
                  <span className="eyebrow flex items-center gap-1 text-[10px] text-offwhite/70">
                    <LuMapPin className="size-3 text-[#f51e45]" />
                    {ubicacion}
                  </span>
                )}
              </div>

              <PageHeading className="display-xl mt-3 font-lato text-4xl font-bold uppercase leading-none tracking-wider text-offwhite md:text-6xl lg:text-7xl">
                {booking.nombre}
              </PageHeading>

              <div className="mt-6 flex items-center gap-2 border-b border-offwhite/10 pb-3">
                <LuHeadphones className="size-4 text-[#f51e45]" />
                <h2 className="eyebrow font-lato text-xs font-bold uppercase tracking-wider text-offwhite">
                  Escucha sus Éxitos
                </h2>
              </div>
            </div>

            {tracks.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-8">
                {tracks.map((track) => (
                  <SongPlayer
                    key={track.audioUrl}
                    image={booking.foto_perfil}
                    songName={track.title}
                    artistName={booking.nombre}
                    audioUrl={track.audioUrl}
                  />
                ))}
              </div>
            )}

            <div className="mt-6">
              <CtaWhatsapp artistName={booking.nombre} />
            </div>
          </div>
        </section>

        {/* Fila 2: Biografía */}
        <section className="mt-14 border border-offwhite/10 bg-black/40 p-8 shadow-xs font-lato md:p-10">
          <span className="eyebrow text-xs font-bold uppercase tracking-widest text-gold">
            Perfil del Artista
          </span>
          <h2 className="display-xl mt-2 text-2xl font-bold uppercase tracking-wider text-offwhite md:text-3xl">
            Biografía & Trayectoria
          </h2>

          <div className="mt-6 border-t border-offwhite/10 pt-6 text-sm leading-relaxed text-offwhite/80 md:text-base">
            {parrafos.length > 0 ? (
              parrafos.map((parrafo, index) => (
                <p key={index} className="mb-3 last:mb-0">
                  {parrafo}
                </p>
              ))
            ) : (
              <p>
                Información biográfica, catálogo de canciones y requerimientos técnicos
                para <strong className="font-bold text-white">{booking.nombre}</strong>{" "}
                gestionados por MBN Booking Ecuador.
              </p>
            )}
          </div>
        </section>

        <div className="mt-10">
          <Link
            href="/booking"
            className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-5 py-2.5 text-xs text-white transition-colors hover:bg-crimson font-lato"
          >
            Volver al catálogo
          </Link>
        </div>
      </main>

      <SiteFooter />
      <JsonLd data={musicGroupJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </div>
  );
}
