"use client";

import type { ComponentProps, ReactNode } from "react";
import { type SubmitHandler, useForm, useWatch } from "react-hook-form";
import { FiLoader } from "react-icons/fi";
import { toast } from "sonner";

import { actionPostRegistroMedio } from "@/actions/media/action-post-registro-medio";
import type { RegistroMedioFormValues } from "@/interfaces/media/interface-registro-medio";

const GENRE_OPTIONS = [
  "rock",
  "urbano",
  "indie",
  "folclor",
  "reggae",
  "pop",
  "electronica",
  "metal",
  "jazz",
  "alternativo",
] as const;

const INPUT_CLASSES =
  "w-full border border-slate-ink/15 bg-white px-4 py-3 text-sm text-slate-ink placeholder:text-slate-ink/35 transition-colors focus:border-[#f51e45] focus:outline-none";

const LABEL_CLASSES = "mb-1.5 block text-xs font-semibold text-slate-ink/75";

const SECTION_TITLE_CLASSES = "text-lg font-bold text-slate-ink";
const SECTION_DIVIDER_CLASSES = "space-y-6 border-t border-slate-ink/10 pt-4";

type FieldError = string | undefined | null;

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  error?: FieldError;
  hint?: string;
  children: ReactNode;
}

function FormField({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
}: FormFieldProps) {
  const labelContent = (
    <>
      {label} {required ? <span className="text-[#f51e45]">*</span> : null}
    </>
  );

  return (
    <div>
      {htmlFor ? (
        <label htmlFor={htmlFor} className={LABEL_CLASSES}>
          {labelContent}
        </label>
      ) : (
        <p className={LABEL_CLASSES}>{labelContent}</p>
      )}
      {children}
      {error ? (
        <p className="mt-1 text-[11px] text-[#f51e45]">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-[11px] text-slate-ink/45">{hint}</p>
      ) : null}
    </div>
  );
}

function Input({ className = "", ...props }: ComponentProps<"input">) {
  return <input {...props} className={`${INPUT_CLASSES} ${className}`} />;
}

function Select({ className = "", ...props }: ComponentProps<"select">) {
  return <select {...props} className={`${INPUT_CLASSES} ${className}`} />;
}

interface CheckboxProps extends ComponentProps<"input"> {
  label: string;
  selected?: boolean;
}

function Checkbox({ label, selected, className = "", ...props }: CheckboxProps) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors ${selected
          ? "border-[#f51e45] bg-[#f51e45]/5 text-slate-ink"
          : "border-slate-ink/15 bg-white text-slate-ink/75 hover:border-slate-ink/30"
        } ${className}`}
    >
      <input
        type="checkbox"
        className="size-4 shrink-0 cursor-pointer accent-[#f51e45]"
        {...props}
      />
      <span className="capitalize">{label}</span>
    </label>
  );
}

interface RadioToggleProps extends ComponentProps<"input"> {
  title: string;
  caption: string;
  selected?: boolean;
}

function RadioToggle({
  title,
  caption,
  selected,
  className = "",
  ...props
}: RadioToggleProps) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${selected
          ? "border-[#f51e45] bg-[#f51e45]/5"
          : "border-slate-ink/15 bg-white hover:border-slate-ink/30"
        } ${className}`}
    >
      <input
        type="radio"
        className="mt-1 size-4 shrink-0 cursor-pointer accent-[#f51e45]"
        {...props}
      />
      <span>
        <span className="block text-sm font-semibold text-slate-ink">{title}</span>
        <span className="mt-0.5 block text-xs text-slate-ink/55">{caption}</span>
      </span>
    </label>
  );
}

export function RegistroMedioForm() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegistroMedioFormValues>({
    defaultValues: {
      mediaName: "",
      address: "",
      email: "",
      contactName: "",
      landlinePhone: "",
      mobilePhone: "",
      mediaType: "",
      audienceAge: "",
      genres: [],
      receiveMonthlyContent: "Si",
    },
  });

  const selectedGenres = useWatch({ control, name: "genres" }) ?? [];
  const receiveMonthlyContent = useWatch({
    control,
    name: "receiveMonthlyContent",
  });

  const onSubmit: SubmitHandler<RegistroMedioFormValues> = async (data) => {
    try {
      const result = await actionPostRegistroMedio(data);

      if (result.estado === "error") {
        toast.warning("Registro fallido", {
          description: result.mensaje || "Inténtalo de nuevo más tarde.",
        });
        return;
      }

      toast.success("Registro exitoso", {
        description:
          "¡Revisaremos tu solicitud y nos pondremos en contacto muy pronto!",
      });

      reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      toast.error("Error del servidor", {
        description: "Ocurrió un error al enviar el formulario.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-12 space-y-12 font-lato"
      noValidate
    >
      <section className="space-y-6">
        <h2 className={SECTION_TITLE_CLASSES}>Información del medio</h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormField
            label="Nombre del medio"
            htmlFor="media-name"
            required
            error={errors.mediaName?.message}
          >
            <Input
              id="media-name"
              placeholder="Ej. Radio Fusión"
              {...register("mediaName", {
                required: "El nombre del medio es obligatorio.",
              })}
            />
          </FormField>

          <FormField
            label="Dirección"
            htmlFor="media-address"
            required
            error={errors.address?.message}
          >
            <Input
              id="media-address"
              placeholder="Ej. Av. Amazonas y Colón"
              {...register("address", {
                required: "La dirección es obligatoria.",
              })}
            />
          </FormField>

          <FormField
            label="Correo"
            htmlFor="media-email"
            required
            error={errors.email?.message}
          >
            <Input
              id="media-email"
              type="email"
              placeholder="medio@email.com"
              {...register("email", {
                required: "El correo es obligatorio.",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                  message: "Ingresa un correo válido.",
                },
              })}
            />
          </FormField>

          <FormField
            label="Nombre del contacto"
            htmlFor="media-contact-name"
            required
            error={errors.contactName?.message}
          >
            <Input
              id="media-contact-name"
              placeholder="Ej. María Pérez"
              {...register("contactName", {
                required: "El nombre del contacto es obligatorio.",
              })}
            />
          </FormField>

          <FormField
            label="Teléfono fijo"
            htmlFor="media-landline"
            required
            error={errors.landlinePhone?.message}
          >
            <Input
              id="media-landline"
              type="tel"
              placeholder="Ej. 02 245 6789"
              {...register("landlinePhone", {
                required: "El teléfono fijo es obligatorio.",
              })}
            />
          </FormField>

          <FormField
            label="Teléfono celular"
            htmlFor="media-mobile"
            required
            error={errors.mobilePhone?.message}
          >
            <Input
              id="media-mobile"
              type="tel"
              placeholder="Ej. +593 99 999 9999"
              {...register("mobilePhone", {
                required: "El teléfono celular es obligatorio.",
              })}
            />
          </FormField>

          <FormField
            label="Tipo de medio"
            htmlFor="media-type"
            required
            error={errors.mediaType?.message}
          >
            <Select
              id="media-type"
              defaultValue=""
              {...register("mediaType", {
                required: "Selecciona el tipo de medio.",
              })}
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option value="TV">TV</option>
              <option value="Radio">Radio</option>
              <option value="Web">Web</option>
            </Select>
          </FormField>

          <FormField
            label="Edad de audiencia"
            htmlFor="media-audience-age"
            required
            error={errors.audienceAge?.message}
          >
            <Select
              id="media-audience-age"
              defaultValue=""
              {...register("audienceAge", {
                required: "Selecciona el rango de edad de audiencia.",
              })}
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option value="15-17">15 - 17</option>
              <option value="18-24">18 - 24</option>
              <option value="25-34">25 - 34</option>
              <option value="35-44">35 - 44</option>
              <option value="44+">44 o más</option>
            </Select>
          </FormField>
        </div>
      </section>

      <section className={SECTION_DIVIDER_CLASSES}>
        <h2 className={SECTION_TITLE_CLASSES}>Géneros</h2>

        <FormField
          label="Selecciona los géneros del medio"
          required
          error={errors.genres?.message}
          hint="Puedes elegir uno o varios géneros."
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {GENRE_OPTIONS.map((genre) => (
              <Checkbox
                key={genre}
                id={`genre-${genre}`}
                value={genre}
                label={genre}
                selected={selectedGenres.includes(genre)}
                {...register("genres", {
                  validate: (value) =>
                    (Array.isArray(value) && value.length > 0) ||
                    "Selecciona al menos un género.",
                })}
              />
            ))}
          </div>
        </FormField>
      </section>

      <section className={SECTION_DIVIDER_CLASSES}>
        <h2 className={SECTION_TITLE_CLASSES}>Suscripción</h2>

        <div className="space-y-3">
          <RadioToggle
            id="receive-monthly-content-yes"
            value="Si"
            title="Recibir contenido mensual"
            caption="Novedades, lanzamientos y notas de prensa cada mes."
            selected={receiveMonthlyContent === "Si"}
            {...register("receiveMonthlyContent", {
              required: "Selecciona una opción.",
            })}
          />

          <RadioToggle
            id="receive-monthly-content-no"
            value="No"
            title="No recibir contenido mensual"
            caption="No deseas recibir comunicaciones mensuales por ahora."
            selected={receiveMonthlyContent === "No"}
            {...register("receiveMonthlyContent", {
              required: "Selecciona una opción.",
            })}
          />

          {errors.receiveMonthlyContent?.message ? (
            <p className="text-xs font-medium text-[#f51e45]">
              {errors.receiveMonthlyContent.message}
            </p>
          ) : null}
        </div>
      </section>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-ink/10 pt-8 sm:flex-row">
        <p className="text-center text-xs text-slate-ink/65 sm:text-left">
          Revisaremos la información del medio y nos pondremos en contacto.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex cursor-pointer items-center gap-2 bg-[#f51e45] px-9 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#d91236] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
        >
          {isSubmitting ? <FiLoader className="size-4 animate-spin" /> : null}
          {isSubmitting ? "Enviando..." : "Enviar formulario"}
        </button>
      </div>
    </form>
  );
}
