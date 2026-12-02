import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  AwardGaleria,
  AwardGaleriaItem,
} from "@/interfaces/awards/interface-award-gala";

interface ApiGaleriaItem {
  id_edicion?: number;
  anio?: number;
  alt?: string;
  foto?: string;
  link_album?: string | null;
}

interface ApiGaleria {
  total_fotos?: number;
  galeria?: ApiGaleriaItem[];
}

async function fetchGaleriaTodos(): Promise<AwardGaleria> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.awards, CACHE_TAGS.awardsGaleria);

  const data = await safeApiGet<ApiGaleria>("/api/mbn-awards/todos");

  const galeria = Array.isArray(data?.galeria)
    ? data.galeria
        .filter(
          (item) => item && item.id_edicion && item.anio && item.foto,
        )
        .map(
          (item): AwardGaleriaItem => ({
            id_edicion: Number(item.id_edicion),
            anio: Number(item.anio),
            alt: String(item.alt ?? `Premios MBN ${item.anio}`),
            foto: String(item.foto),
            link_album:
              typeof item.link_album === "string" && item.link_album.trim()
                ? item.link_album
                : null,
          }),
        )
    : [];

  return {
    total_fotos: Number(data?.total_fotos ?? galeria.length),
    galeria,
  };
}

export async function actionGetGaleriaTodos(): Promise<AwardGaleria | null> {
  try {
    return await fetchGaleriaTodos();
  } catch {
    return null;
  }
}
