"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { actionPostRegistroArtista } from "@/actions/artistas/action-post-registro";
import type { RegistroArtistasFormValues } from "@/actions/artistas/interface-registro-artistas";
import {
  ANIO_INICIO_MAX,
  ANIO_INICIO_MIN,
  TELEFONO_DIGITS_PATTERN,
} from "@/consts/registration/const-limits";
import {
  helperValidatePromoImage,
  helperValidateSongAudio,
} from "@/helpers/registration/helper-file-validate";

export type RegistroArtistasFileKind = "foto" | "audio";

interface UseRegistroFormRules {
  required?: string;
  validate?: ((value: string) => string | boolean) | Record<string, (value: string) => string | boolean>;
}

interface UseRegistroFormReturn {
  register: ReturnType<typeof useForm<RegistroArtistasFormValues>>["register"];
  errors: ReturnType<typeof useForm<RegistroArtistasFormValues>>["formState"]["errors"];
  rules: Record<string, UseRegistroFormRules>;
  isSubmitting: boolean;
  isSubmitDisabled: boolean;
  files: Record<RegistroArtistasFileKind, File | null>;
  fileErrors: Record<RegistroArtistasFileKind, string | null>;
  isSuccess: boolean;
  handleFileChange: (kind: RegistroArtistasFileKind, file: File | null) => void;
  onSubmit: () => Promise<void | undefined>;
}

export function useRegistroForm(): UseRegistroFormReturn {
  const {
    formState: { errors, isSubmitting },
    register,
    handleSubmit,
  } = useForm<RegistroArtistasFormValues>({
    defaultValues: {
      tipo: "",
      nombreArtistico: "",
      paisResidencia: "",
      anioInicio: "",
      biografia: "",
      nombreCancion: "",
      generoMusical: "",
      fechaEstreno: "",
      telefono: "",
      correo: "",
      spotify: "",
      youtube_canal: "",
      youtube_video: "",
      facebook: "",
      instagram: "",
      tiktok: "",
    },
  });

  const [files, setFiles] = useState<Record<RegistroArtistasFileKind, File | null>>({
    foto: null,
    audio: null,
  });
  const [fileErrors, setFileErrors] = useState<Record<RegistroArtistasFileKind, string | null>>({
    foto: null,
    audio: null,
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const hasFileErrors = Boolean(fileErrors.foto || fileErrors.audio);
  const missingRequiredFiles = !files.foto || !files.audio;
  const [isTouchedFiles, setIsTouchedFiles] = useState(false);

  const handleFileChange = useCallback(
    (kind: RegistroArtistasFileKind, file: File | null) => {
      const error = file
        ? kind === "foto"
          ? helperValidatePromoImage(file)
          : helperValidateSongAudio(file)
        : null;

      setFiles((prev) => ({ ...prev, [kind]: file }));
      setFileErrors((prev) => ({ ...prev, [kind]: error }));
      setIsTouchedFiles(true);
    },
    []
  );

  const onSubmit = useCallback(
    async (values: RegistroArtistasFormValues) => {
      if (!files.foto || !files.audio) {
        toast.error("Debes adjuntar la imagen promocional y el audio de la canción.");
        return;
      }

      const telefono = values.telefono.replace(/\D/g, "");

      const result = await actionPostRegistroArtista(
        { ...values, telefono },
        { foto: files.foto, audio: files.audio }
      );

      if (result.estado === "error") {
        toast.error(result.mensaje);
        return;
      }

      toast.success("Postulación registrada con éxito. Se pondrán en contacto contigo.");
      setIsSuccess(true);
    },
    [files]
  );

  const validateTelefono = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (!digits) return "El teléfono es obligatorio.";
    return TELEFONO_DIGITS_PATTERN.test(digits) || "Ingresa un teléfono válido (solo dígitos).";
  };

  const validateAnioInicio = (value: string) => {
    if (!value) return true;
    const anio = Number(value);
    return (
      (Number.isInteger(anio) && anio >= ANIO_INICIO_MIN && anio <= ANIO_INICIO_MAX) ||
      `El año debe estar entre ${ANIO_INICIO_MIN} y ${ANIO_INICIO_MAX}.`
    );
  };

  const rules = {
    tipo: { required: "Selecciona el tipo de artista." },
    nombreArtistico: { required: "El nombre artístico es obligatorio." },
    paisResidencia: { required: "El país de residencia es obligatorio." },
    anioInicio: { validate: validateAnioInicio },
    nombreCancion: { required: "El nombre de la canción es obligatorio." },
    generoMusical: { required: "El género musical es obligatorio." },
    telefono: { validate: validateTelefono },
    correo: {
      required: "El correo es obligatorio.",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
        message: "Ingresa un correo válido.",
      },
    },
  } as const;

  return {
    register,
    errors,
    rules,
    isSubmitting,
    isSubmitDisabled: isSubmitting || hasFileErrors || (missingRequiredFiles && isTouchedFiles),
    files,
    fileErrors,
    isSuccess,
    handleFileChange,
    onSubmit: handleSubmit(onSubmit),
  };
}
