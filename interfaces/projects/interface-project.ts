import type { PaginationMeta } from "@/interfaces/lanzamientos/interface-pagination";

export type ProjectCategory = "Cultural" | "Social";
export type ProjectFilter = "todos" | "cultural" | "social";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  location: string;
  description: string;
  image: string;
}

export interface ProjectListadoParams {
  categoria?: ProjectFilter;
  page?: number;
  limit?: number;
}

export interface ProjectListadoResponse {
  proyectos: ProjectItem[];
  pagination: PaginationMeta;
}
