import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { EventItem } from "@/interfaces/events/interface-event";

interface ApiEvento {
  id?: number;
  nombre?: string;
  foto?: string;
  descripcion?: string;
  seo_descripcion?: string;
  mensaje?: string;
}

async function fetchEventos(): Promise<EventItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.eventos);

  const data = await safeApiGet<ApiEvento[]>("/api/eventos");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.id && item.nombre && item.foto)
    .map((item) => ({
      title: String(item.nombre),
      lineup: String(item.descripcion ?? item.seo_descripcion ?? ""),
      image: String(item.foto),
      tag: "MBN",
    }));
}

export async function actionGetEventos(): Promise<EventItem[]> {
  try {
    return await fetchEventos();
  } catch {
    return [];
  }
}
