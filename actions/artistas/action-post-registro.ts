"use server";

import { API_URL } from "@/consts/api/const-api";

import type {
  RegistroArtistasFiles,
  RegistroArtistasFormValues,
  RegistroArtistasResult,
} from "./interface-registro-artistas";

const FORMULARIOS_ARTISTAS_ENDPOINT = `${API_URL}/api/formularios/artistas`;

function buildRedesPayload(values: RegistroArtistasFormValues): string | null {
  const redes: Record<string, string> = {};

  if (values.spotify) redes.spotify = values.spotify;
  if (values.youtube_canal) redes.youtube_canal = values.youtube_canal;
  if (values.youtube_video) redes.youtube_video = values.youtube_video;
  if (values.facebook) redes.facebook = values.facebook;
  if (values.instagram) redes.instagram = values.instagram;
  if (values.tiktok) redes.tiktok = values.tiktok;

  if (Object.keys(redes).length === 0) return null;
  return JSON.stringify(redes);
}

export async function actionPostRegistroArtista(
  values: RegistroArtistasFormValues,
  files: RegistroArtistasFiles
): Promise<RegistroArtistasResult> {
  try {
    const formData = new FormData();

    formData.append("categoria", values.tipo);
    formData.append("nombre", values.nombreArtistico);
    formData.append("pais", values.paisResidencia);
    formData.append("cancion", values.nombreCancion);
    formData.append("genero", values.generoMusical);
    formData.append("telefono", values.telefono);
    formData.append("correo", values.correo);
    formData.append("foto", files.foto, files.foto.name);
    formData.append("audio", files.audio, files.audio.name);

    if (values.biografia) formData.append("biografia", values.biografia);
    if (values.fechaEstreno) formData.append("fecha_estreno", values.fechaEstreno);

    const redes = buildRedesPayload(values);
    if (redes) formData.append("redes", redes);

    const response = await fetch(FORMULARIOS_ARTISTAS_ENDPOINT, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      return {
        estado: "error",
        mensaje: data.error || "No se pudo registrar la postulación. Intenta nuevamente.",
      };
    }

    return {
      estado: "exito",
      response: {
        message: data.message,
        att_id: data.att_id,
        slug: data.slug,
      },
    };
  } catch {
    return {
      estado: "error",
      mensaje: "Error de conexión con el servidor. Verifica tu conexión e inténtalo de nuevo.",
    };
  }
}
