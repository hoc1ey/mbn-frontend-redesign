import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { PatrocinadorItem } from "@/interfaces/inicio/interface-inicio";

interface ApiPatrocinador {
  id?: number;
  nombre?: string;
  link?: string;
  foto?: string;
}

async function fetchPatrocinadores(): Promise<PatrocinadorItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.patrocinadores);

  const data = await safeApiGet<ApiPatrocinador[]>("/api/inicio/patrocinadores");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.id && item.foto)
    .map((item) => ({
      id: Number(item.id),
      nombre: String(item.nombre ?? ""),
      link: String(item.link ?? ""),
      foto: String(item.foto),
    }));
}

export async function actionGetPatrocinadores(): Promise<
  PatrocinadorItem[] | null
> {
  try {
    return await fetchPatrocinadores();
  } catch {
    return null;
  }
}
