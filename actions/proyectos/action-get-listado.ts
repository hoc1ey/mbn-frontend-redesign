import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  ProjectCategory,
  ProjectItem,
  ProjectListadoParams,
  ProjectListadoResponse,
} from "@/interfaces/projects/interface-project";

const MAX_PAGE_SIZE = 50;

interface ApiProyecto {
  id?: number;
  categoria?: string;
  titulo?: string;
  ubicacion?: string;
  fecha?: string;
  descripcion?: string;
  seo_descripcion?: string;
  foto?: string;
}

interface ApiProyectos {
  proyectos?: ApiProyecto[];
  pagination?: ProjectListadoResponse["pagination"];
}

function toCategory(value: unknown): ProjectCategory {
  return String(value ?? "").toLowerCase() === "social" ? "Social" : "Cultural";
}

async function fetchListado({
  categoria = "todos",
  page = 1,
  limit = 6,
}: ProjectListadoParams = {}): Promise<ProjectListadoResponse> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.proyectos);

  const safePage = Math.max(Math.trunc(page) || 1, 1);
  const safeLimit = Math.min(
    Math.max(Math.trunc(limit) || 6, 1),
    MAX_PAGE_SIZE,
  );

  const response = await safeApiGet<ApiProyectos>("/api/proyectos", {
    categoria: categoria === "todos" ? null : categoria,
    page: safePage,
    limit: safeLimit,
  });

  const proyectos = Array.isArray(response?.proyectos)
    ? response.proyectos
        .filter((item) => item && item.id && item.titulo && item.foto)
        .map(
          (item): ProjectItem => ({
            id: String(item.id),
            title: String(item.titulo),
            category: toCategory(item.categoria),
            year: String(item.fecha ?? ""),
            location: String(item.ubicacion ?? ""),
            description: String(item.descripcion ?? ""),
            image: String(item.foto),
          }),
        )
    : [];

  return {
    proyectos,
    pagination: response?.pagination ?? {
      total_records: proyectos.length,
      total_pages: 1,
      actual_page: safePage,
      limit: safeLimit,
    },
  };
}

export async function actionGetListado(
  params: ProjectListadoParams = {},
): Promise<ProjectListadoResponse | null> {
  try {
    return await fetchListado(params);
  } catch {
    return null;
  }
}
