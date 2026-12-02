import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  EventoEspecialCard,
  MediosMbn,
} from "@/interfaces/inicio/interface-inicio";

interface ApiMediosMbn {
  mbn_tv?: {
    titulo?: string;
    enlace_youtube?: string | null;
    fecha_actualizacion?: string | null;
  } | null;
  mbn_radio?: {
    id?: number;
    titulo?: string;
    emisora?: string;
    descripcion?: string;
    foto?: string | null;
    link_streaming?: string | null;
  } | null;
  evento_especial?: {
    id?: number;
    titulo?: string;
    slug?: string;
    foto?: string;
    link1?: string;
    link2?: string | null;
  } | null;
}

function toEventoEspecialCard(
  data: NonNullable<ApiMediosMbn["evento_especial"]>,
): EventoEspecialCard | null {
  if (!data.id) return null;

  return {
    id: Number(data.id),
    titulo: String(data.titulo ?? ""),
    slug: String(data.slug ?? ""),
    foto: String(data.foto ?? ""),
    link1: String(data.link1 ?? "/evento-especial"),
    link2:
      typeof data.link2 === "string" && data.link2.trim() ? data.link2 : null,
  };
}

async function fetchMediosMbn(): Promise<MediosMbn> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.inicio,
    CACHE_TAGS.mediosMbn,
    CACHE_TAGS.radio,
    CACHE_TAGS.eventoEspecial,
  );

  const data = await safeApiGet<ApiMediosMbn>("/api/inicio/medios-mbn");

  return {
    mbn_tv: data?.mbn_tv
      ? {
          titulo: String(data.mbn_tv.titulo ?? ""),
          enlace_youtube:
            typeof data.mbn_tv.enlace_youtube === "string"
              ? data.mbn_tv.enlace_youtube
              : null,
          fecha_actualizacion:
            typeof data.mbn_tv.fecha_actualizacion === "string"
              ? data.mbn_tv.fecha_actualizacion
              : null,
        }
      : null,
    mbn_radio: data?.mbn_radio?.id
      ? {
          id: Number(data.mbn_radio.id),
          titulo: String(data.mbn_radio.titulo ?? ""),
          emisora: String(data.mbn_radio.emisora ?? ""),
          descripcion: String(data.mbn_radio.descripcion ?? ""),
          foto:
            typeof data.mbn_radio.foto === "string" ? data.mbn_radio.foto : null,
          link_streaming:
            typeof data.mbn_radio.link_streaming === "string"
              ? data.mbn_radio.link_streaming
              : null,
        }
      : null,
    evento_especial: data?.evento_especial
      ? toEventoEspecialCard(data.evento_especial)
      : null,
  };
}

export async function actionGetMediosMbn(): Promise<MediosMbn | null> {
  try {
    return await fetchMediosMbn();
  } catch {
    return null;
  }
}
