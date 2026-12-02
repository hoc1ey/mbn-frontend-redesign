import type { PaginationMeta } from "@/interfaces/lanzamientos/interface-pagination";

export interface BookingGeneroOption {
  title: string;
  value: string;
}

export interface BookingListItem {
  id: number | string;
  slug: string;
  foto: string;
  nombre: string;
  genero_musica: string;
  acerca_del_artista: string;
  seo_descripcion: string;
}

export type BookingGeneroFilter = "all" | string;

export interface BookingListadoParams {
  page: number;
  limit: number;
  genero: BookingGeneroFilter | null;
  busqueda: string | null;
}

export interface BookingListadoResponse {
  artistas: BookingListItem[];
  pagination: PaginationMeta;
}

export interface BookingDetalle {
  success: boolean;
  id: number | string;
  slug: string;
  nombre: string;
  colaboradores: string;
  acerca_del_artista: string;
  seo_descripcion: string;
  genero_musica_artista: string;
  ciudad: string;
  pais: string;
  foto_perfil: string;
  cancion_1: string | null;
  cancion_2: string | null;
  titulo_cancion_1?: string;
  titulo_cancion_2?: string;
}
