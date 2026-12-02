import {
  AUDIO_ACCEPTED_EXTENSIONS,
  AUDIO_MAX_SIZE_BYTES,
  FOTO_ACCEPTED_EXTENSIONS,
  FOTO_MAX_SIZE_BYTES,
} from "@/consts/registration/const-limits";

function hasAcceptedExtension(fileName: string, accepted: readonly string[]): boolean {
  const extension = fileName.split(".").pop();
  if (!extension) return false;
  return accepted.includes(extension.toLowerCase());
}

export function helperValidatePromoImage(file: File): string | null {
  if (!hasAcceptedExtension(file.name, FOTO_ACCEPTED_EXTENSIONS)) {
    return "Formato inválido. Solo se aceptan imágenes JPG, PNG o WEBP.";
  }
  if (file.size > FOTO_MAX_SIZE_BYTES) {
    return "La imagen supera el límite de 5MB.";
  }
  return null;
}

export function helperValidateSongAudio(file: File): string | null {
  if (!hasAcceptedExtension(file.name, AUDIO_ACCEPTED_EXTENSIONS)) {
    return "Formato inválido. Solo se aceptan archivos MP3.";
  }
  if (file.size > AUDIO_MAX_SIZE_BYTES) {
    return "El audio supera el límite de 15MB.";
  }
  return null;
}
