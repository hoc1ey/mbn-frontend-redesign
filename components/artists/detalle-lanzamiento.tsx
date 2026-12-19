import Image from "next/image";

import { ArtistaBiografia } from "@/components/artists/artista-biografia";
import { ArtistaRedes } from "@/components/artists/artista-redes";
import { PageHeading } from "@/components/common/page-heading";
import { SongPlayer } from "@/components/common/song-player";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";
import type { LanzamientoDetalle } from "@/interfaces/lanzamientos/interface-detalle-lanzamiento";

interface DetalleLanzamientoProps {
  artist: LanzamientoDetalle;
}

const TIPO_LABEL: Record<LanzamientoDetalle["tipo"], string> = {
  nacional: "Nacional",
  internacional: "Internacional",
};

export function DetalleLanzamiento({ artist }: DetalleLanzamientoProps) {
  const tipoLabel = TIPO_LABEL[artist.tipo];
  const basePath = artist.tipo === "nacional" ? "/artistas-nacionales" : "/artistas-internacionales";
  const canonicalUrl = `${SITE_URL}${basePath}/${artist.slug}`;
  const year = artist.estreno.match(/\d{4}/)?.[0];
  const hasYoutube = Boolean(artist.youtube_id);
  const hasSpotify = Boolean(artist.url_spotify_embed);

  const musicGroupJsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: artist.nombre,
    image: artist.foto_perfil,
    genre: artist.genero,
    url: canonicalUrl,
    "sameAs": [
      artist.url_spotify,
      artist.url_youtube_video,
      artist.url_redes_sociales.instagram,
      artist.url_redes_sociales.youtube,
    ].filter((url): url is string => Boolean(url)),
  };

  const musicRecordingJsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: artist.cancion,
    byArtist: { "@type": "MusicGroup", name: artist.nombre, image: artist.foto_perfil },
    genre: artist.genero,
    url: canonicalUrl,
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-14 md:px-10 md:pt-15">
        {/* Fila 1: Portada + Metadata + Biografía */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <span
              className="eyebrow text-base font-bold uppercase tracking-wider text-[#f51e45] font-lato"
            >
              Lanzamiento {tipoLabel}
              {year ? ` · ${year}` : ""}
            </span>

            <PageHeading className="display-xl mt-1 text-3xl font-bold uppercase tracking-wide text-white md:text-5xl lg:text-5xl leading-none font-lato">
              {artist.nombre}
            </PageHeading>

            <h2 className="eyebrow mt-3 text-base font-semibold tracking-wider text-gold font-lato">
              {artist.cancion}
            </h2>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div
              data-artist-cover
              className="overflow-hidden border border-offwhite/10 bg-black/40 p-2 shadow-md"
            >
              <Image
                src={artist.foto_perfil}
                alt={`Foto promocional de ${artist.nombre}`}
                width={768}
                height={768}
                priority
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          <div className="order-3 lg:order-3 lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <div className="grid grid-cols-2 gap-y-5 gap-x-8 border-y border-offwhite/10 py-6 sm:grid-cols-4">
              <div>
                <span className="eyebrow flex items-center gap-1 text-[15px] text-offwhite/70">
                  Estreno
                </span>
                <p className="mt-1 text-xs font-bold text-white md:text-sm">{artist.estreno}</p>
              </div>
              <div>
                <span className="eyebrow text-[15px] text-offwhite/70">Género</span>
                <p className="mt-1 text-xs font-bold text-white md:text-sm">{artist.genero}</p>
              </div>
              <div>
                <span className="eyebrow text-[15px] text-offwhite/70">Origen</span>
                <p className="mt-1 text-xs font-bold text-white md:text-sm">{artist.pais}</p>
              </div>
              <div>
                <span className="eyebrow text-[15px] text-offwhite/70">Tipo</span>
                <p className="mt-1 text-xs font-bold text-white md:text-sm">{tipoLabel}</p>
              </div>
            </div>

            <ArtistaBiografia html={artist.descripcion_cancion} />
          </div>
        </section>

        {/* Fila 2: Reproductor de Audio + Video de YouTube */}
        <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div
            className={
              hasYoutube
                ? "lg:col-span-5 lg:col-start-2"
                : "lg:col-span-6 lg:col-start-4"
            }
          >
            <SongPlayer
              image={artist.foto_perfil}
              songName={artist.cancion}
              artistName={artist.nombre}
              audioUrl={artist.audio_preview}
            />
          </div>

          {hasYoutube && (
            <div className="overflow-hidden rounded-2xl border border-offwhite/10 bg-black shadow-sm lg:col-span-5">
              <iframe
                className="aspect-video size-full"
                src={`https://www.youtube.com/embed/${artist.youtube_id}?rel=0&modestbranding=1`}
                title={`Video de ${artist.nombre}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </section>

        {/* Fila 3: Spotify Embed + Redes Sociales */}
        <section className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {hasSpotify && (
            <div className="overflow-hidden rounded-2xl border border-offwhite/10 bg-black/40 shadow-sm lg:col-span-6">
              <iframe
                src={artist.url_spotify_embed}
                width="100%"
                height="352"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={`Spotify de ${artist.nombre}`}
              />
            </div>
          )}

          <ArtistaRedes
            urlRedes={artist.url_redes_sociales}
            centered={!hasSpotify}
          />
        </section>
      </main>

      <SiteFooter />
      <JsonLd data={musicGroupJsonLd} />
      <JsonLd data={musicRecordingJsonLd} />
    </div>
  );
}
