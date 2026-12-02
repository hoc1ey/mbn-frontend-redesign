import { cacheLife, cacheTag } from "next/cache";

import {
  CACHE_TAGS,
  cacheTagBooking,
} from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { BookingDetalle } from "@/interfaces/booking/interface-booking";

interface ApiBookingDetalle {
  success?: boolean;
  id?: number;
  slug?: string;
  nombre?: string;
  colaboradores?: string;
  acerca_del_artista?: string;
  seo_descripcion?: string;
  genero_musica_artista?: string;
  ciudad?: string;
  pais?: string;
  foto_perfil?: string;
  cancion_1?: string | null;
  cancion_2?: string | null;
}

async function fetchDetalle(
  identificador: string,
): Promise<BookingDetalle | null> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.booking, cacheTagBooking(identificador));

  const data = await safeApiGet<ApiBookingDetalle>(
    `/api/booking/detalle/${encodeURIComponent(identificador)}`,
  );

  if (!data?.id || !data.slug) {
    return null;
  }

  const slug = String(data.slug);

  cacheTag(
    CACHE_TAGS.bookingListado,
    cacheTagBooking(slug),
    cacheTagBooking(String(data.id)),
  );

  return {
    success: Boolean(data.success ?? true),
    id: Number(data.id),
    slug,
    nombre: String(data.nombre ?? ""),
    colaboradores: String(data.colaboradores ?? ""),
    acerca_del_artista: String(data.acerca_del_artista ?? ""),
    seo_descripcion: String(data.seo_descripcion ?? ""),
    genero_musica_artista: String(data.genero_musica_artista ?? ""),
    ciudad: String(data.ciudad ?? ""),
    pais: String(data.pais ?? ""),
    foto_perfil: String(data.foto_perfil ?? ""),
    cancion_1:
      typeof data.cancion_1 === "string" && data.cancion_1.trim()
        ? data.cancion_1
        : null,
    cancion_2:
      typeof data.cancion_2 === "string" && data.cancion_2.trim()
        ? data.cancion_2
        : null,
  };
}

export async function actionGetDetalle(
  identificador: string,
): Promise<BookingDetalle | null> {
  try {
    return await fetchDetalle(identificador);
  } catch {
    return null;
  }
}
