import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { BannerItem } from "@/interfaces/inicio/interface-inicio";

interface ApiBanner {
  id?: number;
  foto?: string;
}

async function fetchBanners(): Promise<BannerItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.banners);

  const data = await safeApiGet<ApiBanner[]>("/api/inicio/banners");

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

export async function actionGetBanners(): Promise<BannerItem[] | null> {
  try {
    return await fetchBanners();
  } catch {
    return null;
  }
}
