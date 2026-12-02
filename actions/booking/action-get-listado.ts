import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  BookingListadoParams,
  BookingListadoResponse,
  BookingListItem,
} from "@/interfaces/booking/interface-booking";
import type { PaginationMeta } from "@/interfaces/lanzamientos/interface-pagination";

const MAX_PAGE_SIZE = 50;

interface ApiBookingItem {
  id?: number;
  slug?: string;
  foto?: string;
  nombre?: string;
  genero_musica?: string;
  acerca_del_artista?: string;
  seo_descripcion?: string;
}

interface ApiBookingListado {
  artistas?: ApiBookingItem[];
  pagination?: PaginationMeta;
}

async function fetchListado({
  page = 1,
  limit = 12,
  genero = null,
  busqueda = null,
}: Partial<BookingListadoParams>): Promise<BookingListadoResponse> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.booking, CACHE_TAGS.bookingListado);

  const safePage = Math.max(Math.trunc(page) || 1, 1);
  const safeLimit = Math.min(
    Math.max(Math.trunc(limit) || 12, 1),
    MAX_PAGE_SIZE,
  );

  const response = await safeApiGet<ApiBookingListado>("/api/booking", {
    page: safePage,
    limit: safeLimit,
    genero: genero && genero !== "all" ? genero : null,
    busqueda: busqueda?.trim() || null,
  });

  const artistas = Array.isArray(response?.artistas)
    ? response.artistas
        .filter((item) => item && item.id !== undefined && item.slug && item.foto)
        .map(
          (item): BookingListItem => ({
            id: Number(item.id),
            slug: String(item.slug),
            foto: String(item.foto),
            nombre: String(item.nombre ?? ""),
            genero_musica: String(item.genero_musica ?? ""),
            acerca_del_artista: String(item.acerca_del_artista ?? ""),
            seo_descripcion: String(item.seo_descripcion ?? ""),
          }),
        )
    : [];

  return {
    artistas,
    pagination: response?.pagination ?? {
      total_records: artistas.length,
      total_pages: 1,
      actual_page: safePage,
      limit: safeLimit,
    },
  };
}

export async function actionGetListado(
  params: Partial<BookingListadoParams>,
): Promise<BookingListadoResponse | null> {
  try {
    return await fetchListado(params);
  } catch {
    return null;
  }
}
