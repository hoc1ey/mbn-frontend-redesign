import { cacheLife, cacheTag } from "next/cache";

import {
  CACHE_TAGS,
  cacheTagLanzamiento,
} from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import {
  toSpotifyEmbedUrl,
  toYoutubeId,
} from "@/helpers/lanzamientos/helper-artista-texto";
import type { LanzamientoDetalle } from "@/interfaces/lanzamientos/interface-detalle-lanzamiento";
import type { ReleaseItemType } from "@/interfaces/lanzamientos/interface-lanzamiento";

interface ApiLanzamientoDetalle {
  id?: number;
  slug?: string;
  nombre?: string;
  cancion?: string;
  colaboradores?: string;
  descripcion_cancion?: string;
  seo_descripcion?: string;
  url_spotify?: string | null;
  url_youtube_video?: string | null;
  url_redes_sociales?: Record<string, unknown> | null;
  genero?: string;
  estreno?: string | null;
  anio?: number | null;
  pais?: string;
  tipo?: string;
  audio_preview?: string | null;
  foto_perfil?: string;
}

function toTipo(value: unknown): ReleaseItemType {
  return String(value ?? "").toLowerCase() === "internacional"
    ? "internacional"
    : "nacional";
}

function toRedes(
  value: ApiLanzamientoDetalle["url_redes_sociales"],
): Record<string, string> {
  if (!value || typeof value !== "object") {
    return {};
  }

  const redes: Record<string, string> = {};

  for (const [key, url] of Object.entries(value)) {
    if (typeof url !== "string" || url.trim().length === 0) {
      continue;
    }

    redes[key === "youtube_canal" ? "youtube" : key] = url;
  }

  return redes;
}

async function fetchDetalle(
  identificador: string,
): Promise<LanzamientoDetalle | null> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.lanzamientos,
    cacheTagLanzamiento(identificador),
  );

  const data = await safeApiGet<ApiLanzamientoDetalle>(
    `/api/lanzamientos/detalle/${encodeURIComponent(identificador)}`,
  );

  if (!data?.id || !data.slug) {
    return null;
  }

  const tipo = toTipo(data.tipo);
  const urlYoutube =
    typeof data.url_youtube_video === "string" ? data.url_youtube_video : "";
  const urlSpotify = typeof data.url_spotify === "string" ? data.url_spotify : "";
  const slug = String(data.slug);

  cacheTag(
    tipo === "nacional"
      ? CACHE_TAGS.lanzamientosNacionales
      : CACHE_TAGS.lanzamientosInternacionales,
    cacheTagLanzamiento(slug),
    cacheTagLanzamiento(String(data.id)),
  );

  return {
    id: String(data.id),
    slug,
    nombre: String(data.nombre ?? ""),
    cancion: String(data.cancion ?? ""),
    colaboradores: String(data.colaboradores ?? ""),
    descripcion_cancion: String(data.descripcion_cancion ?? ""),
    seo_descripcion: String(data.seo_descripcion ?? ""),
    url_spotify: urlSpotify,
    url_youtube_video: urlYoutube,
    url_redes_sociales: toRedes(data.url_redes_sociales),
    genero: String(data.genero ?? ""),
    estreno: String(data.estreno ?? data.anio ?? ""),
    pais: String(data.pais ?? ""),
    tipo,
    audio_preview: String(data.audio_preview ?? ""),
    foto_perfil: String(data.foto_perfil ?? ""),
    youtube_id: toYoutubeId(urlYoutube),
    url_spotify_embed: toSpotifyEmbedUrl(urlSpotify),
  };
}

export async function actionGetDetalle(
  identificador: string,
): Promise<LanzamientoDetalle | null> {
  try {
    return await fetchDetalle(identificador);
  } catch {
    return null;
  }
}
