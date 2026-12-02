"use client";

import { useForm } from "react-hook-form";
import { LuSend } from "react-icons/lu";
import { toast } from "sonner";

import { actionPostComentario } from "@/actions/news/action-post-comentario";
import { COMENTARIO_MAX_CHARS } from "@/consts/news/const-limits";

interface ComentarioFormValues {
  usuario: string;
  correo: string;
  comentario: string;
}

interface ComentarioFormProps {
  idNoticia: number;
  parentId?: number | null;
  onDone?: () => void;
}

const INPUT_CLASS =
  "w-full rounded-md border border-slate-ink/20 bg-white px-3.5 py-2.5 text-sm text-slate-ink placeholder:text-slate-ink/35 focus:border-[#f51e45] focus:outline-none focus:ring-1 focus:ring-[#f51e45] font-lato";
const LABEL_CLASS =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-ink/75 font-lato";

export function ComentarioForm({ idNoticia, parentId = null, onDone }: ComentarioFormProps) {
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ComentarioFormValues>({
    defaultValues: { usuario: "", correo: "", comentario: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    const result = await actionPostComentario({
      id_noticia: idNoticia,
      usuario: values.usuario.trim(),
      correo: values.correo.trim(),
      comentario: values.comentario.trim(),
      parent_id: parentId,
    });

    if (result.estado === "error") {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    reset();
    onDone?.();
  });

  return (
    <form onSubmit={onSubmit} className={parentId ? "mt-4 space-y-4" : "space-y-4"} noValidate>
      {parentId ? (
        <p className="font-lato text-[11px] font-bold uppercase tracking-wider text-slate-ink/60">
          Respondiendo al comentario #{parentId}
        </p>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={parentId ? `usuario-${parentId}` : "usuario"} className={LABEL_CLASS}>
            Nombre *
          </label>
          <input
            id={parentId ? `usuario-${parentId}` : "usuario"}
            type="text"
            required
            placeholder="Tu nombre completo"
            className={INPUT_CLASS}
            {...register("usuario", { required: "El nombre es obligatorio." })}
          />
          {errors.usuario ? (
            <p className="mt-1 text-xs font-semibold text-[#f51e45]">{errors.usuario.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor={parentId ? `correo-${parentId}` : "correo"} className={LABEL_CLASS}>
            Correo Electrónico *
          </label>
          <input
            id={parentId ? `correo-${parentId}` : "correo"}
            type="email"
            required
            placeholder="tu@correo.com"
            className={INPUT_CLASS}
            {...register("correo", {
              required: "El correo es obligatorio.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                message: "Ingresa un correo válido.",
              },
            })}
          />
          {errors.correo ? (
            <p className="mt-1 text-xs font-semibold text-[#f51e45]">{errors.correo.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={parentId ? `comentario-${parentId}` : "comentario"} className={LABEL_CLASS}>
          Comentario *
        </label>
        <textarea
          id={parentId ? `comentario-${parentId}` : "comentario"}
          required
          rows={parentId ? 3 : 4}
          placeholder="Escribe tu punto de vista sobre esta nota..."
          maxLength={COMENTARIO_MAX_CHARS}
          className={`${INPUT_CLASS} py-3.5`}
          {...register("comentario", {
            required: "El comentario es obligatorio.",
            maxLength: {
              value: COMENTARIO_MAX_CHARS,
              message: `Máximo ${COMENTARIO_MAX_CHARS} caracteres.`,
            },
          })}
        />
        {errors.comentario ? (
          <p className="mt-1 text-xs font-semibold text-[#f51e45]">{errors.comentario.message}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-7 py-3 text-xs text-white shadow-md transition-all hover:bg-crimson disabled:cursor-not-allowed disabled:opacity-60 font-lato"
        >
          <LuSend className="size-3.5" />
          {isSubmitting ? "Enviando…" : parentId ? "Enviar Respuesta" : "Publicar Comentario"}
        </button>

        {parentId && onDone ? (
          <button
            type="button"
            onClick={onDone}
            className="eyebrow cursor-pointer text-xs text-slate-ink/50 transition-colors hover:text-slate-ink"
          >
            Cancelar
          </button>
        ) : null}
      </div>
    </form>
  );
}
