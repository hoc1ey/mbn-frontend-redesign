import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { AwardAnio } from "@/interfaces/awards/interface-award-gala";

interface ApiAnioItem {
  id?: number;
  anio?: number;
  slug?: string;
}

async function fetchAnios(): Promise<AwardAnio[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.awards, CACHE_TAGS.awardsAnios, CACHE_TAGS.premiosAnios);

  let data: ApiAnioItem[] | null;

  try {
    data = await safeApiGet<ApiAnioItem[]>("/api/mbn-awards/anios");
  } catch {
    data = await safeApiGet<ApiAnioItem[]>("/api/inicio/premios-anios");
  }

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && Number.isFinite(Number(item.anio)))
    .map((item) => {
      const anio = Number(item.anio);
      return {
        anio,
        slug: String(item.slug ?? anio),
      };
    })
    .sort((a, b) => b.anio - a.anio);
}

export async function actionGetAnios(): Promise<AwardAnio[] | null> {
  try {
    return await fetchAnios();
  } catch {
    return null;
  }
}
