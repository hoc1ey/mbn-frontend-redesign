"use server";

import { updateTag } from "next/cache";

import {
  CACHE_TAGS,
  cacheTagNoticia,
} from "@/consts/api/const-cache-tags";
import { COMENTARIO_MAX_CHARS } from "@/consts/news/const-limits";
import { apiPost, ApiError } from "@/helpers/api/helper-api-fetch";
import type {
  ComentarioPayload,
  ComentarioSubmitResult,
} from "@/interfaces/news/interface-comentario";

const MESSAGE_COMENTARIO = "Comentario registrado con éxito.";
const MESSAGE_RESPUESTA = "Respuesta registrada con éxito.";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ApiComentarioResponse {
  success?: boolean;
  message?: string;
  com_id?: number;
}

export async function actionPostComentario(
  payload: ComentarioPayload,
): Promise<ComentarioSubmitResult> {
  try {
    const usuario = payload.usuario.trim();
    const correo = payload.correo.trim();
    const comentario = payload.comentario.trim();

    if (!usuario || !EMAIL_PATTERN.test(correo)) {
      return { estado: "error", message: "Completa nombre y un correo válido." };
    }

    if (!comentario || comentario.length > COMENTARIO_MAX_CHARS) {
      return {
        estado: "error",
        message: `El comentario debe tener entre 1 y ${COMENTARIO_MAX_CHARS} caracteres.`,
      };
    }

    const data = await apiPost<ApiComentarioResponse>("/api/noticias/comentario", {
      id_noticia: payload.id_noticia,
      usuario,
      correo,
      comentario,
      parent_id: payload.parent_id,
    });

    if (!data?.success || data.com_id === undefined) {
      return {
        estado: "error",
        message: data?.message || "No se pudo registrar el comentario.",
      };
    }

    updateTag(CACHE_TAGS.noticias);
    updateTag(CACHE_TAGS.noticiasComentarios);
    updateTag(cacheTagNoticia(String(payload.id_noticia)));

    return {
      estado: "exito",
      message:
        data.message ||
        (payload.parent_id === null ? MESSAGE_COMENTARIO : MESSAGE_RESPUESTA),
      com_id: Number(data.com_id),
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return { estado: "error", message: error.message };
    }

    return {
      estado: "error",
      message:
        "Error de conexión con el servidor. Verifica tu conexión e inténtalo de nuevo.",
    };
  }
}
