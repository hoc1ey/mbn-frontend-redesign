export interface RegistroArtistasFormValues {
  tipo: string;
  nombreArtistico: string;
  paisResidencia: string;
  anioInicio: string;
  biografia: string;
  nombreCancion: string;
  generoMusical: string;
  fechaEstreno: string;
  telefono: string;
  correo: string;
  spotify: string;
  youtube_canal: string;
  youtube_video: string;
  facebook: string;
  instagram: string;
  tiktok: string;
}

export interface RegistroArtistasFiles {
  foto: File;
  audio: File;
}

export interface RegistroArtistasRedes {
  spotify?: string;
  youtube?: string;
  facebook?: string;
  instagram?: string;
  tiktok?: string;
}

export interface RegistroArtistasActionResponse {
  ok: boolean;
  success: boolean;
  message?: string;
  att_id?: number;
  slug?: string;
  url_foto_guardada?: string;
  url_audio_guardado?: string;
  error?: string;
}

export type RegistroArtistasResult =
  | { estado: "exito"; response: Omit<RegistroArtistasActionResponse, "ok" | "success" | "error"> }
  | { estado: "error"; mensaje: string };
