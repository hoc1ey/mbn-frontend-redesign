import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { LanzamientoDestacado } from "@/interfaces/inicio/interface-inicio";
import type { ReleaseItemType } from "@/interfaces/lanzamientos/interface-lanzamiento";

interface ApiLanzamientoDestacado {
  id?: number;
  slug?: string;
  foto?: string;
  nombre?: string;
  cancion?: string;
  tipo?: string;
  pais?: string;
  fecha_estreno?: string;
  seo_descripcion?: string;
}

function toTipo(value: unknown): ReleaseItemType {
  return String(value ?? "").toLowerCase() === "internacional"
    ? "internacional"
    : "nacional";
}

async function fetchUltimosLanzamientos(): Promise<LanzamientoDestacado[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.ultimosLanzamientos, CACHE_TAGS.lanzamientos);

  const data = await safeApiGet<ApiLanzamientoDestacado[]>(
    "/api/inicio/ultimos-lanzamientos",
  );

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
      cancion: String(item.cancion ?? ""),
      tipo: toTipo(item.tipo),
      pais: String(item.pais ?? ""),
      fecha_estreno: String(item.fecha_estreno ?? ""),
      seo_descripcion: String(item.seo_descripcion ?? ""),
    }));
}

export async function actionGetUltimosLanzamientos(): Promise<
  LanzamientoDestacado[] | null
> {
  try {
    return await fetchUltimosLanzamientos();
  } catch {
    return null;
  }
}
