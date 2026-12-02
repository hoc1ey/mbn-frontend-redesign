import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { EventoEspecial } from "@/interfaces/inicio/interface-inicio";

async function fetchEventoEspecial(): Promise<EventoEspecial | null> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.eventoEspecial);

  const data = await safeApiGet<EventoEspecial>("/api/evento-especial");

  if (!data?.activo || !data.id) {
    return null;
  }

  return {
    activo: true,
    id: Number(data.id),
    titulo: String(data.titulo ?? ""),
    slug: String(data.slug ?? ""),
    fecha: String(data.fecha ?? ""),
    lugar: String(data.lugar ?? ""),
    texto: String(data.texto ?? ""),
    seo_descripcion: String(data.seo_descripcion ?? ""),
    foto_principal: String(data.foto_principal ?? ""),
    collage_fotos: Array.isArray(data.collage_fotos)
      ? data.collage_fotos
          .filter(
            (foto): foto is string =>
              typeof foto === "string" && foto.trim().length > 0,
          )
          .slice(0, 5)
      : [],
    url_externa:
      typeof data.url_externa === "string" && data.url_externa.trim()
        ? data.url_externa
        : null,
    fecha_actualizacion:
      typeof data.fecha_actualizacion === "string"
        ? data.fecha_actualizacion
        : null,
  };
}

export async function actionGetEventoEspecial(): Promise<EventoEspecial | null> {
  try {
    return await fetchEventoEspecial();
  } catch {
    return null;
  }
}
