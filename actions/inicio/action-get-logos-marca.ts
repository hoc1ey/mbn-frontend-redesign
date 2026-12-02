import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { LogoMarcaItem } from "@/interfaces/inicio/interface-inicio";

interface ApiLogoMarca {
  id?: number;
  foto?: string;
}

async function fetchLogosMarca(): Promise<LogoMarcaItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.logosMarca);

  const data = await safeApiGet<ApiLogoMarca[]>("/api/inicio/logos-marca");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.id && item.foto)
    .map((item) => ({
      id: Number(item.id),
      foto: String(item.foto),
    }));
}

export async function actionGetLogosMarca(): Promise<LogoMarcaItem[] | null> {
  try {
    return await fetchLogosMarca();
  } catch {
    return null;
  }
}
