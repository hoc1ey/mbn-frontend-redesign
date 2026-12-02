import type { ReleaseItemType } from "@/interfaces/lanzamientos/interface-lanzamiento";

export interface MenuEvento {
  activo: boolean;
  evento: {
    id: number;
    titulo: string;
    slug: string;
  } | null;
}

export interface EventoEspecialCard {
  id: number;
  titulo: string;
  slug: string;
  foto: string;
  link1: string;
  link2: string | null;
}

export interface MediosMbn {
  mbn_tv: {
    titulo: string;
    enlace_youtube: string | null;
    fecha_actualizacion: string | null;
  } | null;
  mbn_radio: {
    id: number;
    titulo: string;
    emisora: string;
    descripcion: string;
    foto: string | null;
    link_streaming: string | null;
  } | null;
  evento_especial: EventoEspecialCard | null;
}

export interface LanzamientoDestacado {
  id: number;
  slug: string;
  foto: string;
  nombre: string;
  cancion: string;
  tipo: ReleaseItemType;
  pais: string;
  fecha_estreno: string;
  seo_descripcion: string;
}

export interface BookingPopularItem {
  id: number;
  slug: string;
  foto: string;
  nombre: string;
  genero_musica: string;
  acerca_del_artista: string;
  seo_descripcion: string;
}

export interface BannerItem {
  id: number;
  foto: string;
}

export interface UltimaNoticiaItem {
  id: number;
  slug: string;
  foto: string;
  titulo: string;
  fecha_publicacion: string;
  seo_descripcion: string;
  contenido_corto: string;
}

export interface CarteleraItem {
  car_id: number;
  titulo: string;
  lugar: string;
  fecha: string;
  foto: string;
  slug: string;
}

export interface LogoMarcaItem {
  id: number;
  foto: string;
}

export interface PatrocinadorItem {
  id: number;
  nombre: string;
  link: string;
  foto: string;
}

export interface EventoEspecial {
  activo: boolean;
  id: number;
  titulo: string;
  slug: string;
  fecha: string;
  lugar: string;
  texto: string;
  seo_descripcion: string;
  foto_principal: string;
  collage_fotos: string[];
  url_externa: string | null;
  fecha_actualizacion: string | null;
}
