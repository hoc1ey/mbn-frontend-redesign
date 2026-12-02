import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  RadioPageData,
  RadioStation,
} from "@/interfaces/radio/interface-radio-station";

interface ApiEmisora {
  id?: number;
  titulo?: string;
  emisora?: string;
  descripcion?: string;
  foto?: string;
  link_streaming?: string;
}

interface ApiMundoHits {
  id?: number;
  titulo?: string;
  foto?: string;
  link_boton?: string;
}

interface ApiRadio {
  emisoras?: ApiEmisora[];
  mundo_hits?: ApiMundoHits | null;
}

function toEmisora(item: ApiEmisora): RadioStation | null {
  if (!item || !item.id || !item.titulo || !item.foto) {
    return null;
  }

  return {
    id: String(item.id),
    name: String(item.titulo),
    image: String(item.foto),
    alt: String(item.titulo),
    frequency: String(item.emisora ?? ""),
    description: String(item.descripcion ?? ""),
    streamUrl:
      typeof item.link_streaming === "string" && item.link_streaming.trim()
        ? item.link_streaming
        : undefined,
  };
}

async function fetchRadio(): Promise<RadioPageData> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.radio);

  const data = await safeApiGet<ApiRadio>("/api/mbn-radio");

  const emisoras = Array.isArray(data?.emisoras)
    ? data.emisoras
        .map(toEmisora)
        .filter((item): item is RadioStation => item !== null)
    : [];

  const mundoHits =
    data?.mundo_hits && data.mundo_hits.id && data.mundo_hits.foto
      ? {
          id: String(data.mundo_hits.id),
          name: String(data.mundo_hits.titulo ?? "Mundo Hits"),
          image: String(data.mundo_hits.foto),
          alt: String(data.mundo_hits.titulo ?? "Mundo Hits"),
          externalUrl:
            typeof data.mundo_hits.link_boton === "string" &&
            data.mundo_hits.link_boton.trim()
              ? data.mundo_hits.link_boton
              : undefined,
        }
      : null;

  return { emisoras, mundoHits };
}

export async function actionGetRadio(): Promise<RadioPageData | null> {
  try {
    return await fetchRadio();
  } catch {
    return null;
  }
}
