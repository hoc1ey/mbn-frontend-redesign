export interface NoticiaListadoItem {
  id: number;
  slug: string;
  foto: string;
  titulo: string;
  contenido_corto: string;
  fecha_publicacion: string;
}

export interface NoticiaListadoPagination {
  total_records: number;
  total_pages: number;
  actual_page: number;
  limit: number;
}

export interface NoticiaListadoResponse {
  noticias: NoticiaListadoItem[];
  pagination: NoticiaListadoPagination;
}

export interface NoticiaListadoParams {
  page: number;
  limit: number;
}
