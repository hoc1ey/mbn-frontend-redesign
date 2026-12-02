export type ComentarioTipoNodo = "comentario" | "respuesta" | "respuesta_hilo";

export interface ComentarioNodo {
  id_comentario: number;
  usuario: string;
  comentario: string;
  fecha: string;
  tipo_nodo: ComentarioTipoNodo;
  puede_responder: boolean;
  respuestas: ComentarioNodo[];
}

export interface NoticiaDetalle {
  success: boolean;
  id: number;
  slug: string;
  autor: string;
  seo: string;
  url_foto: string;
  foto_secundaria: string | null;
  fecha_publicacion: string;
  titulo_publicacion: string;
  contenido: string;
  slug_noticia_anterior: string | null;
  slug_noticia_siguiente: string | null;
  comentarios: ComentarioNodo[];
}

export interface ComentarioPayload {
  id_noticia: number;
  usuario: string;
  correo: string;
  comentario: string;
  parent_id: number | null;
}

export type ComentarioSubmitResult =
  | { estado: "exito"; message: string; com_id: number }
  | { estado: "error"; message: string };
