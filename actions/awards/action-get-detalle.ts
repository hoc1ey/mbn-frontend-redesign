import { cacheLife, cacheTag } from "next/cache";

import {
  CACHE_TAGS,
  cacheTagAward,
} from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { AwardGala } from "@/interfaces/awards/interface-award-gala";

interface ApiGala {
  id?: number;
  anio?: number;
  alt?: string;
  fotos?: string[];
  link_album?: string | null;
}

async function fetchDetalle(
  identificador: string,
): Promise<AwardGala | null> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.awards,
    CACHE_TAGS.awardsGaleria,
    cacheTagAward(identificador),
  );

  const data = await safeApiGet<ApiGala>(
    `/api/mbn-awards/detalle/${encodeURIComponent(identificador)}`,
  );

  if (!data?.id || !data.anio || !Array.isArray(data.fotos)) {
    return null;
  }

  const anio = Number(data.anio);
  const fotos = data.fotos.filter(
    (foto): foto is string => typeof foto === "string" && foto.trim().length > 0,
  );

  if (fotos.length === 0) {
    return null;
  }

  cacheTag(
    cacheTagAward(String(anio)),
    cacheTagAward(String(data.id)),
  );

  return {
    id: Number(data.id),
    anio,
    alt: String(data.alt ?? `Premios MBN ${anio}`),
    fotos,
    link_album:
      typeof data.link_album === "string" && data.link_album.trim()
        ? data.link_album
        : null,
  };
}

export async function actionGetDetalle(
  identificador: string,
): Promise<AwardGala | null> {
  try {
    return await fetchDetalle(identificador);
  } catch {
    return null;
  }
}
