import type { ReleaseItemType } from "./interface-lanzamiento";

export interface LanzamientoDetalle {
  id: string;
  slug: string;
  nombre: string;
  cancion: string;
  colaboradores: string;
  descripcion_cancion: string;
  seo_descripcion: string;
  url_spotify: string;
  url_youtube_video: string;
  url_redes_sociales: Record<string, string>;
  genero: string;
  estreno: string;
  pais: string;
  tipo: ReleaseItemType;
  audio_preview: string;
  foto_perfil: string;
  youtube_id: string;
  url_spotify_embed: string;
}
