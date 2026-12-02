const MB = 1024 * 1024;

export const FOTO_MAX_SIZE_BYTES = 5 * MB;

export const AUDIO_MAX_SIZE_BYTES = 15 * MB;

export const FOTO_ACCEPTED_EXTENSIONS = ["jpg", "jpeg", "png", "webp"] as const;

export const AUDIO_ACCEPTED_EXTENSIONS = ["mp3"] as const;

export const FOTO_INPUT_ACCEPT = "image/jpeg,image/png,image/webp";

export const AUDIO_INPUT_ACCEPT = "audio/mp3,audio/mpeg";

export const FOTO_MAX_SIZE_LABEL = "5MB";

export const AUDIO_MAX_SIZE_LABEL = "15MB";

export const ANIO_INICIO_MIN = 1950;

export const ANIO_INICIO_MAX = 2030;

export const TELEFONO_DIGITS_PATTERN = /^[0-9]{7,15}$/;
