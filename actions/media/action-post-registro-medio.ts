"use server";

import { apiPost, ApiError } from "@/helpers/api/helper-api-fetch";
import type {
  RegistroMedioActionResponse,
  RegistroMedioFormValues,
  RegistroMedioResult,
} from "@/interfaces/media/interface-registro-medio";

const FORMULARIOS_RADIOS_ENDPOINT = "/api/formularios/radios";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export async function actionPostRegistroMedio(
  values: RegistroMedioFormValues
): Promise<RegistroMedioResult> {
  try {
    const nombre = values.mediaName.trim();
    const tipo = values.mediaType;
    const correo = values.email.trim();
    const telefono = onlyDigits(values.mobilePhone);
    const telefonoFijo = onlyDigits(values.landlinePhone);
    const nombreContacto = values.contactName.trim();
    const genero = values.genres.map((genre) => genre.trim()).filter(Boolean).join(", ");
    const edadAudiencia = values.audienceAge;

    if (
      !nombre ||
      !tipo ||
      !correo ||
      !telefono ||
      !nombreContacto ||
      !genero ||
      !edadAudiencia
    ) {
      return {
        estado: "error",
        mensaje: "Completa todos los campos obligatorios.",
      };
    }

    if (!EMAIL_PATTERN.test(correo)) {
      return { estado: "error", mensaje: "Ingresa un correo válido." };
    }

    const payload: Record<string, string> = {
      nombre,
      tipo,
      correo,
      telefono,
      nombre_contacto: nombreContacto,
      genero,
      edad_audiencia: edadAudiencia,
      direccion: values.address.trim(),
      contenido_mensual: values.receiveMonthlyContent,
    };

    if (telefonoFijo) {
      payload.telefono_fijo = telefonoFijo;
    }

    const data = await apiPost<RegistroMedioActionResponse>(
      FORMULARIOS_RADIOS_ENDPOINT,
      payload
    );

    if (!data?.success) {
      return {
        estado: "error",
        mensaje:
          data?.message ||
          data?.error ||
          "No se pudo registrar el medio. Intenta nuevamente.",
      };
    }

    return {
      estado: "exito",
      response: {
        message:
          data.message ||
          "Medio de comunicación registrado con éxito y en espera de auditoría.",
        reg_id: data.reg_id,
      },
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return { estado: "error", mensaje: error.message };
    }

    return {
      estado: "error",
      mensaje:
        "Error de conexión con el servidor. Verifica tu conexión e inténtalo de nuevo.",
    };
  }
}
