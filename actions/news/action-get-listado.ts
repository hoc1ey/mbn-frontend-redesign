import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { NEWS_ITEMS_PER_PAGE } from "@/consts/news/const-limits";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  NoticiaListadoItem,
  NoticiaListadoParams,
  NoticiaListadoResponse,
} from "@/interfaces/news/interface-noticia";

const MAX_PAGE_SIZE = 50;

interface ApiNoticiaItem {
  id?: number;
  slug?: string;
  foto?: string;
  titulo?: string;
  contenido_corto?: string;
  fecha_publicacion?: string;
}

interface ApiNoticiasListado {
  noticias?: ApiNoticiaItem[];
  pagination?: NoticiaListadoResponse["pagination"];
}

async function fetchListado({
  page = 1,
  limit = NEWS_ITEMS_PER_PAGE,
}: Partial<NoticiaListadoParams>): Promise<NoticiaListadoResponse> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.noticias, CACHE_TAGS.noticiasListado);

  const safePage = Math.max(Math.trunc(page) || 1, 1);
  const safeLimit = Math.min(
    Math.max(Math.trunc(limit) || NEWS_ITEMS_PER_PAGE, 1),
    MAX_PAGE_SIZE,
  );

  const response = await safeApiGet<ApiNoticiasListado>("/api/noticias", {
    page: safePage,
    limit: safeLimit,
  });

  const noticias = Array.isArray(response?.noticias)
    ? response.noticias
        .filter((item) => item && item.id && item.slug && item.foto)
        .map(
          (item): NoticiaListadoItem => ({
            id: Number(item.id),
            slug: String(item.slug),
            foto: String(item.foto),
            titulo: String(item.titulo ?? ""),
            contenido_corto: String(item.contenido_corto ?? ""),
            fecha_publicacion: String(item.fecha_publicacion ?? ""),
          }),
        )
    : [];

  return {
    noticias,
    pagination: response?.pagination ?? {
      total_records: noticias.length,
      total_pages: 1,
      actual_page: safePage,
      limit: safeLimit,
    },
  };
}

export async function actionGetListado(
  params: Partial<NoticiaListadoParams>,
): Promise<NoticiaListadoResponse | null> {
  try {
    return await fetchListado(params);
  } catch {
    return null;
  }
}
