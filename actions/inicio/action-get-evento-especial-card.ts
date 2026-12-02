import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { EventoEspecialCard } from "@/interfaces/inicio/interface-inicio";

interface ApiEventoEspecialCardResponse {
  activo?: boolean;
  data?: {
    id?: number;
    titulo?: string;
    slug?: string;
    foto?: string;
    link1?: string;
    link2?: string | null;
  } | null;
}

async function fetchEventoEspecialCard(): Promise<EventoEspecialCard | null> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.inicio,
    CACHE_TAGS.eventoEspecialCard,
    CACHE_TAGS.eventoEspecial,
  );

  const response = await safeApiGet<ApiEventoEspecialCardResponse>(
    "/api/inicio/evento-especial",
  );

  if (!response?.activo || !response.data?.id) {
    return null;
  }

  return {
    id: Number(response.data.id),
    titulo: String(response.data.titulo ?? ""),
    slug: String(response.data.slug ?? ""),
    foto: String(response.data.foto ?? ""),
    link1: String(response.data.link1 ?? "/evento-especial"),
    link2:
      typeof response.data.link2 === "string" && response.data.link2.trim()
        ? response.data.link2
        : null,
  };
}

export async function actionGetEventoEspecialCard(): Promise<EventoEspecialCard | null> {
  try {
    return await fetchEventoEspecialCard();
  } catch {
    return null;
  }
}
