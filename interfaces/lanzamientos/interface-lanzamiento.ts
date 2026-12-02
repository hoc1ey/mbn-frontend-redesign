import type { PaginationMeta } from "./interface-pagination";

export const RELEASE_TYPES = ["nacional", "internacional", "todos"] as const;
export type ReleaseListType = (typeof RELEASE_TYPES)[number];

export type ReleaseItemType = "nacional" | "internacional";

export interface LanzamientoItem {
  id: string;
  slug: string;
  foto: string;
  nombre: string;
  cancion: string;
  tipo: ReleaseItemType;
  pais: string;
  fecha_estreno: string;
  seo_descripcion: string;
}

export interface LanzamientoListadoResponse {
  lanzamientos: LanzamientoItem[];
  pagination: PaginationMeta;
}

export interface LanzamientoListadoParams {
  page?: number;
  limit?: number;
  anio?: number | null;
  tipo?: ReleaseListType;
  orden?: string;
}
