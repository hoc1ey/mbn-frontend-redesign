import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { UltimaNoticiaItem } from "@/interfaces/inicio/interface-inicio";

interface ApiUltimaNoticia {
  id?: number;
  slug?: string;
  foto?: string;
  titulo?: string;
  fecha_publicacion?: string;
  seo_descripcion?: string;
  contenido_corto?: string;
}

async function fetchUltimasNoticias(): Promise<UltimaNoticiaItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.inicio,
    CACHE_TAGS.ultimasNoticias,
    CACHE_TAGS.noticias,
    CACHE_TAGS.noticiasListado,
  );

  const data = await safeApiGet<ApiUltimaNoticia[]>("/api/inicio/ultimas-noticias");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.id && item.slug && item.foto)
    .map((item) => ({
      id: Number(item.id),
      slug: String(item.slug),
      foto: String(item.foto),
      titulo: String(item.titulo ?? ""),
      fecha_publicacion: String(item.fecha_publicacion ?? ""),
      seo_descripcion: String(item.seo_descripcion ?? ""),
      contenido_corto: String(item.contenido_corto ?? ""),
    }));
}

export async function actionGetUltimasNoticias(): Promise<
  UltimaNoticiaItem[] | null
> {
  try {
    return await fetchUltimasNoticias();
  } catch {
    return null;
  }
}
