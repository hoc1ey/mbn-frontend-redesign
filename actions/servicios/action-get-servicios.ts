import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { ServiceItem } from "@/interfaces/servicios/interface-service";

interface ApiServicio {
  id?: number;
  nombre?: string;
  foto?: string;
  descripcion?: string;
  seo_descripcion?: string;
  mensaje?: string;
}

async function fetchServicios(): Promise<ServiceItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.servicios);

  const data = await safeApiGet<ApiServicio[]>("/api/servicios");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.id && item.nombre && item.foto)
    .map((item) => ({
      title: String(item.nombre),
      subtitle: "MBN",
      description: String(item.descripcion ?? ""),
      image: String(item.foto),
      alt: String(item.nombre),
      whatsappMessage: String(item.mensaje ?? ""),
    }));
}

export async function actionGetServicios(): Promise<ServiceItem[]> {
  try {
    return await fetchServicios();
  } catch {
    return [];
  }
}
