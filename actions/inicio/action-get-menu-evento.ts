import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { MenuEvento } from "@/interfaces/inicio/interface-inicio";

async function fetchMenuEvento(): Promise<MenuEvento> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.inicio, CACHE_TAGS.menuEvento, CACHE_TAGS.eventoEspecial);

  const data = await safeApiGet<MenuEvento>("/api/inicio/menu-evento");

  return {
    activo: Boolean(data?.activo),
    evento: data?.evento ?? null,
  };
}

export async function actionGetMenuEvento(): Promise<MenuEvento | null> {
  try {
    return await fetchMenuEvento();
  } catch {
    return null;
  }
}
