import { cacheLife, cacheTag } from "next/cache";

import {
  CACHE_TAGS,
  cacheTagNoticia,
} from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type {
  ComentarioNodo,
  ComentarioTipoNodo,
  NoticiaDetalle,
} from "@/interfaces/news/interface-comentario";

interface ApiComentario {
  id_comentario?: number;
  usuario?: string;
  comentario?: string;
  fecha?: string;
  tipo_nodo?: string;
  puede_responder?: boolean;
  respuestas?: ApiComentario[] | null;
}

interface ApiNoticiaDetalle {
  success?: boolean;
  id?: number;
  slug?: string;
  autor?: string;
  seo?: string;
  url_foto?: string;
  foto_secundaria?: string | null;
  fecha_publicacion?: string;
  titulo_publicacion?: string;
  contenido?: string;
  slug_noticia_anterior?: string | null;
  slug_noticia_siguiente?: string | null;
  comentarios?: ApiComentario[] | null;
}

const TIPOS_NODO: ComentarioTipoNodo[] = [
  "comentario",
  "respuesta",
  "respuesta_hilo",
];

function toComentario(node: ApiComentario): ComentarioNodo | null {
  if (!node || node.id_comentario === undefined) {
    return null;
  }

  const tipo = TIPOS_NODO.includes(node.tipo_nodo as ComentarioTipoNodo)
    ? (node.tipo_nodo as ComentarioTipoNodo)
    : "comentario";

  return {
    id_comentario: Number(node.id_comentario),
    usuario: String(node.usuario ?? ""),
    comentario: String(node.comentario ?? ""),
    fecha: String(node.fecha ?? ""),
    tipo_nodo: tipo,
    puede_responder: Boolean(node.puede_responder),
    respuestas: Array.isArray(node.respuestas)
      ? node.respuestas
          .map(toComentario)
          .filter((item): item is ComentarioNodo => item !== null)
      : [],
  };
}

async function fetchDetalle(
  identificador: string,
): Promise<NoticiaDetalle | null> {
  "use cache";
  cacheLife("max");
  cacheTag(
    CACHE_TAGS.noticias,
    CACHE_TAGS.noticiasComentarios,
    cacheTagNoticia(identificador),
  );

  const data = await safeApiGet<ApiNoticiaDetalle>(
    `/api/noticias/detalle/${encodeURIComponent(identificador)}`,
  );

  if (!data?.id || !data.slug) {
    return null;
  }

  const slug = String(data.slug);

  cacheTag(
    cacheTagNoticia(slug),
    cacheTagNoticia(String(data.id)),
  );

  return {
    success: Boolean(data.success ?? true),
    id: Number(data.id),
    slug,
    autor: String(data.autor ?? "Redacción MBN"),
    seo: String(data.seo ?? ""),
    url_foto: String(data.url_foto ?? ""),
    foto_secundaria:
      typeof data.foto_secundaria === "string" && data.foto_secundaria.trim()
        ? data.foto_secundaria
        : null,
    fecha_publicacion: String(data.fecha_publicacion ?? ""),
    titulo_publicacion: String(data.titulo_publicacion ?? ""),
    contenido: String(data.contenido ?? ""),
    slug_noticia_anterior:
      typeof data.slug_noticia_anterior === "string" &&
      data.slug_noticia_anterior.trim()
        ? data.slug_noticia_anterior
        : null,
    slug_noticia_siguiente:
      typeof data.slug_noticia_siguiente === "string" &&
      data.slug_noticia_siguiente.trim()
        ? data.slug_noticia_siguiente
        : null,
    comentarios: Array.isArray(data.comentarios)
      ? data.comentarios
          .map(toComentario)
          .filter((item): item is ComentarioNodo => item !== null)
      : [],
  };
}

export async function actionGetDetalle(
  identificador: string,
): Promise<NoticiaDetalle | null> {
  try {
    return await fetchDetalle(identificador);
  } catch {
    return null;
  }
}
