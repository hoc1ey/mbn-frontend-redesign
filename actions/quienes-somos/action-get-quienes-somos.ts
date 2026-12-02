import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { QuienesSomosData } from "@/interfaces/quienes-somos/interface-quienes-somos";

interface ApiQuienesSomos {
  success?: boolean;
  titulo?: string;
  seo_descripcion?: string;
  foto?: string | null;
  contenido?: string;
  fecha_actualizacion?: string | null;
}

async function fetchQuienesSomos(): Promise<QuienesSomosData | null> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.quienesSomos);

  const data = await safeApiGet<ApiQuienesSomos>("/api/quienes-somos");

  if (!data?.success || !data.titulo) {
    return null;
  }

  return {
    success: true,
    titulo: String(data.titulo),
    seo_descripcion: String(data.seo_descripcion ?? ""),
    foto:
      typeof data.foto === "string" && data.foto.trim() ? data.foto : null,
    contenido: String(data.contenido ?? ""),
    fecha_actualizacion:
      typeof data.fecha_actualizacion === "string" &&
      data.fecha_actualizacion.trim()
        ? data.fecha_actualizacion
        : null,
  };
}

export async function actionGetQuienesSomos(): Promise<QuienesSomosData | null> {
  try {
    return await fetchQuienesSomos();
  } catch {
    return null;
  }
}
