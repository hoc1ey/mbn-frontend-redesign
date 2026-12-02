import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { DEFAULT_RELEASE_SORT } from "@/consts/lanzamientos/const-orden";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  LanzamientoItem,
  LanzamientoListadoParams,
  LanzamientoListadoResponse,
  ReleaseItemType,
  ReleaseListType,
} from "@/interfaces/lanzamientos/interface-lanzamiento";
import type { PaginationMeta } from "@/interfaces/lanzamientos/interface-pagination";

const MAX_PAGE_SIZE = 50;
const MAX_YEAR_PAGES = 10;

interface ApiLanzamientoItem {
  id?: number;
  slug?: string;
  foto?: string;
  nombre?: string;
  cancion?: string;
  tipo?: string;
  pais?: string;
  anio?: number;
  fecha_estreno?: string;
  seo_descripcion?: string;
}

interface ApiListadoResponse {
  artistas?: ApiLanzamientoItem[];
  pagination?: PaginationMeta;
}

function endpointFor(tipo: ReleaseItemType): string {
  return tipo === "nacional"
    ? "/api/lanzamientos/nacionales"
    : "/api/lanzamientos/internacionales";
}

function clampLimit(limit: number): number {
  if (!Number.isFinite(limit)) return 12;
  return Math.min(Math.max(Math.trunc(limit), 1), MAX_PAGE_SIZE);
}

function toItem(
  item: ApiLanzamientoItem,
  tipo: ReleaseItemType,
): LanzamientoItem | null {
  if (!item || item.id === undefined || !item.slug || !item.foto) {
    return null;
  }

  return {
    id: String(item.id),
    slug: String(item.slug),
    foto: String(item.foto),
    nombre: String(item.nombre ?? ""),
    cancion: String(item.cancion ?? ""),
    tipo,
    pais: String(item.pais ?? ""),
    fecha_estreno: String(item.fecha_estreno ?? item.anio ?? ""),
    seo_descripcion: String(item.seo_descripcion ?? ""),
  };
}

function toListado(
  response: ApiListadoResponse | null,
  tipo: ReleaseItemType,
): LanzamientoListadoResponse {
  const items = Array.isArray(response?.artistas)
    ? response.artistas
        .map((item) => toItem(item, tipo))
        .filter((item): item is LanzamientoItem => item !== null)
    : [];

  const pagination = response?.pagination ?? {
    total_records: items.length,
    total_pages: 1,
    actual_page: 1,
    limit: items.length || 1,
  };

  return { lanzamientos: items, pagination };
}

async function fetchListado({
  page = 1,
  limit = 12,
  anio = null,
  tipo = "todos",
  orden = DEFAULT_RELEASE_SORT,
}: LanzamientoListadoParams): Promise<LanzamientoListadoResponse> {
  "use cache";
  cacheLife("max");

  const tags: string[] = [CACHE_TAGS.lanzamientos];

  if (tipo === "nacional") tags.push(CACHE_TAGS.lanzamientosNacionales);
  if (tipo === "internacional") tags.push(CACHE_TAGS.lanzamientosInternacionales);
  if (tipo === "todos") {
    tags.push(
      CACHE_TAGS.lanzamientosNacionales,
      CACHE_TAGS.lanzamientosInternacionales,
    );
  }

  cacheTag(...tags);

  const safePage = Math.max(Math.trunc(page) || 1, 1);
  const safeLimit = clampLimit(limit);
  const safeOrden = orden === "asc" ? "asc" : "desc";

  if (tipo !== "todos") {
    const response = await safeApiGet<ApiListadoResponse>(endpointFor(tipo), {
      page: safePage,
      limit: safeLimit,
      anio,
      orden: safeOrden,
    });

    return toListado(response, tipo);
  }

  const [nacionales, internacionales] = await Promise.all([
    safeApiGet<ApiListadoResponse>(endpointFor("nacional"), {
      page: 1,
      limit: MAX_PAGE_SIZE,
      anio,
      orden: safeOrden,
    }),
    safeApiGet<ApiListadoResponse>(endpointFor("internacional"), {
      page: 1,
      limit: MAX_PAGE_SIZE,
      anio,
      orden: safeOrden,
    }),
  ]);

  const combined = [
    ...toListado(nacionales, "nacional").lanzamientos,
    ...toListado(internacionales, "internacional").lanzamientos,
  ].sort((a, b) => {
    const yearA = Number(a.fecha_estreno.match(/\d{4}/)?.[0] ?? 0);
    const yearB = Number(b.fecha_estreno.match(/\d{4}/)?.[0] ?? 0);
    return safeOrden === "asc" ? yearA - yearB : yearB - yearA;
  });

  const totalRecords = combined.length;
  const totalPages = Math.max(Math.ceil(totalRecords / safeLimit), 1);
  const actualPage = Math.min(safePage, totalPages);
  const start = (actualPage - 1) * safeLimit;

  return {
    lanzamientos: combined.slice(start, start + safeLimit),
    pagination: {
      total_records: totalRecords,
      total_pages: totalPages,
      actual_page: actualPage,
      limit: safeLimit,
    },
  };
}

export async function actionGetListado(
  params: LanzamientoListadoParams,
): Promise<LanzamientoListadoResponse | null> {
  try {
    return await fetchListado(params);
  } catch {
    return null;
  }
}

async function fetchAniosForTipo(tipo: ReleaseItemType): Promise<number[]> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.lanzamientos,
    tipo === "nacional"
      ? CACHE_TAGS.lanzamientosNacionales
      : CACHE_TAGS.lanzamientosInternacionales,
  );

  const firstPage = await fetchListado({
    page: 1,
    limit: MAX_PAGE_SIZE,
    tipo,
    orden: "desc",
    anio: null,
  });

  const totalPages = Math.min(
    Math.max(firstPage.pagination.total_pages, 1),
    MAX_YEAR_PAGES,
  );

  const remainingPages = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) =>
      fetchListado({
        page: index + 2,
        limit: MAX_PAGE_SIZE,
        tipo,
        orden: "desc",
        anio: null,
      }),
    ),
  );

  const years = new Set<number>();

  for (const item of [
    ...firstPage.lanzamientos,
    ...remainingPages.flatMap((page) => page.lanzamientos),
  ]) {
    const year = Number(item.fecha_estreno.match(/\d{4}/)?.[0]);
    if (Number.isFinite(year) && year > 0) {
      years.add(year);
    }
  }

  return Array.from(years).sort((a, b) => b - a);
}

async function fetchAnios(tipo: ReleaseListType): Promise<number[]> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.lanzamientos,
    CACHE_TAGS.lanzamientosNacionales,
    CACHE_TAGS.lanzamientosInternacionales,
  );

  if (tipo === "todos") {
    const [nacionales, internacionales] = await Promise.all([
      fetchAniosForTipo("nacional"),
      fetchAniosForTipo("internacional"),
    ]);

    return Array.from(new Set([...nacionales, ...internacionales])).sort(
      (a, b) => b - a,
    );
  }

  return fetchAniosForTipo(tipo);
}

export async function actionGetAnios(
  tipo: ReleaseListType = "todos",
): Promise<number[] | null> {
  try {
    return await fetchAnios(tipo);
  } catch {
    return null;
  }
}
