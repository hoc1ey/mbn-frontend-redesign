import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { CarteleraItem } from "@/interfaces/inicio/interface-inicio";

interface ApiCarteleraItem {
  car_id?: number;
  titulo?: string;
  lugar?: string;
  fecha?: string;
  foto?: string;
  slug?: string;
}

async function fetchCartelera(): Promise<CarteleraItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.cartelera, CACHE_TAGS.eventos);

  const data = await safeApiGet<ApiCarteleraItem[]>(
    "/api/inicio/cartelera-recomendados",
  );

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.car_id && item.foto)
    .map((item) => ({
      car_id: Number(item.car_id),
      titulo: String(item.titulo ?? ""),
      lugar: String(item.lugar ?? ""),
      fecha: String(item.fecha ?? ""),
      foto: String(item.foto),
      slug: String(item.slug ?? ""),
    }));
}

export async function actionGetCartelera(): Promise<CarteleraItem[] | null> {
  try {
    return await fetchCartelera();
  } catch {
    return null;
  }
}
