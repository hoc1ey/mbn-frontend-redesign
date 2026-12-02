import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { BookingPopularItem } from "@/interfaces/inicio/interface-inicio";

interface ApiBookingPopular {
  id?: number;
  slug?: string;
  foto?: string;
  nombre?: string;
  genero_musica?: string;
  acerca_del_artista?: string;
  seo_descripcion?: string;
}

async function fetchBookingPopular(): Promise<BookingPopularItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.bookingPopular, CACHE_TAGS.booking);

  const data = await safeApiGet<ApiBookingPopular[]>("/api/inicio/booking-popular");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.id && item.slug && item.foto)
    .map((item) => ({
      id: Number(item.id),
      slug: String(item.slug),
      foto: String(item.foto),
      nombre: String(item.nombre ?? ""),
      genero_musica: String(item.genero_musica ?? ""),
      acerca_del_artista: String(item.acerca_del_artista ?? ""),
      seo_descripcion: String(item.seo_descripcion ?? ""),
    }));
}

export async function actionGetBookingPopular(): Promise<
  BookingPopularItem[] | null
> {
  try {
    return await fetchBookingPopular();
  } catch {
    return null;
  }
}
