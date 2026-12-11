"use client";

import { FiLoader } from "react-icons/fi";

import {
  AUDIO_INPUT_ACCEPT,
  AUDIO_MAX_SIZE_LABEL,
  FOTO_INPUT_ACCEPT,
  FOTO_MAX_SIZE_LABEL,
} from "@/consts/registration/const-limits";
import { useRegistroForm } from "@/hooks/registration/hook-use-registro-form";
import { FileUploadCampo } from "./file-upload-campo";
import { RegistroExito } from "./registro-exito";

const INPUT_CLASSES =
  "w-full border border-slate-ink/15 bg-white px-4 py-3 text-sm text-slate-ink placeholder:text-slate-ink/35 focus:border-[#f51e45] focus:outline-none transition-colors";

const LABEL_CLASSES = "mb-1.5 block text-xs font-semibold text-slate-ink/75";

const SECTION_TITLE_CLASSES = "text-lg font-bold text-slate-ink";
const SECTION_DIVIDER_CLASSES = "space-y-6 border-t border-slate-ink/10 pt-4";

type FieldError = string | undefined | null;

function ErrorMensaje({ message }: { message: FieldError }) {
  if (!message) return null;
  return <p className="mt-1 text-[11px] text-[#f51e45]">{message}</p>;
}

export function RegistroForm() {
  const {
    register,
    errors,
    rules,
    isSubmitting,
    isSubmitDisabled,
    files,
    fileErrors,
    isSuccess,
    handleFileChange,
    onSubmit,
  } = useRegistroForm();

  if (isSuccess) {
    return <RegistroExito />;
  }

  return (
    <form onSubmit={onSubmit} className="mt-12 space-y-12 font-lato" noValidate>
      <section className="space-y-6">
        <h2 className={SECTION_TITLE_CLASSES}>Información artística</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tipo" className={LABEL_CLASSES}>
              Tipo <span className="text-[#f51e45]">*</span>
            </label>
            <select
              id="tipo"
              {...register("tipo", rules.tipo)}
              className={INPUT_CLASSES}
            >
              <option value="">Selecciona una opción</option>
              <option value="nacional">Nacional (Ecuador)</option>
              <option value="internacional">Internacional</option>
            </select>
            <ErrorMensaje message={errors.tipo?.message} />
          </div>

          <div>
            <label htmlFor="nombreArtistico" className={LABEL_CLASSES}>
              Nombre artístico <span className="text-[#f51e45]">*</span>
            </label>
            <input
              id="nombreArtistico"
              type="text"
              placeholder="Ej. Luna Roja"
              {...register("nombreArtistico", rules.nombreArtistico)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.nombreArtistico?.message} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="paisResidencia" className={LABEL_CLASSES}>
              País de residencia <span className="text-[#f51e45]">*</span>
            </label>
            <input
              id="paisResidencia"
              type="text"
              placeholder="Ej. Ecuador"
              {...register("paisResidencia", rules.paisResidencia)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.paisResidencia?.message} />
          </div>

          <div>
            <label htmlFor="anioInicio" className={LABEL_CLASSES}>
              Año que inició la carrera musical
            </label>
            <input
              id="anioInicio"
              type="number"
              min="1950"
              max="2030"
              placeholder="Ej. 2018"
              {...register("anioInicio", rules.anioInicio)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.anioInicio?.message} />
          </div>
        </div>

        <div>
          <label htmlFor="biografia" className={LABEL_CLASSES}>
            Biografía
          </label>
          <textarea
            id="biografia"
            rows={3}
            placeholder="Cuéntanos un poco sobre tu propuesta artística, trayectoria e identidad musical."
            {...register("biografia")}
            className={INPUT_CLASSES}
          />
        </div>
      </section>

      <section className={SECTION_DIVIDER_CLASSES}>
        <h2 className={SECTION_TITLE_CLASSES}>Lanzamiento musical</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nombreCancion" className={LABEL_CLASSES}>
              Nombre de canción <span className="text-[#f51e45]">*</span>
            </label>
            <input
              id="nombreCancion"
              type="text"
              placeholder="Ej. Volver a empezar"
              {...register("nombreCancion", rules.nombreCancion)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.nombreCancion?.message} />
          </div>

          <div>
            <label htmlFor="generoMusical" className={LABEL_CLASSES}>
              Género musical <span className="text-[#f51e45]">*</span>
            </label>
            <input
              id="generoMusical"
              type="text"
              placeholder="Ej. Pop urbano"
              {...register("generoMusical", rules.generoMusical)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.generoMusical?.message} />
          </div>
        </div>

        <div className="sm:pr-2.5 sm:w-1/2">
          <label htmlFor="fechaEstreno" className={LABEL_CLASSES}>
            Fecha de estreno
          </label>
          <input
            id="fechaEstreno"
            type="date"
            {...register("fechaEstreno")}
            className={INPUT_CLASSES}
          />
        </div>
      </section>

      <section className={SECTION_DIVIDER_CLASSES}>
        <h2 className={SECTION_TITLE_CLASSES}>Contacto</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="telefono" className={LABEL_CLASSES}>
              Teléfono <span className="text-[#f51e45]">*</span>
            </label>
            <input
              id="telefono"
              type="tel"
              placeholder="+593 99 999 9999"
              {...register("telefono", rules.telefono)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.telefono?.message} />
          </div>

          <div>
            <label htmlFor="correo" className={LABEL_CLASSES}>
              Correo <span className="text-[#f51e45]">*</span>
            </label>
            <input
              id="correo"
              type="email"
              placeholder="artista@email.com"
              {...register("correo", rules.correo)}
              className={INPUT_CLASSES}
            />
            <ErrorMensaje message={errors.correo?.message} />
          </div>
        </div>
      </section>

      <section className={SECTION_DIVIDER_CLASSES}>
        <h2 className={SECTION_TITLE_CLASSES}>Redes y material</h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="spotify" className={LABEL_CLASSES}>
              Spotify
            </label>
            <input
              id="spotify"
              type="url"
              placeholder="https://open.spotify.com/..."
              {...register("spotify")}
              className={INPUT_CLASSES}
            />
          </div>

          <div>
            <label htmlFor="youtube_canal" className={LABEL_CLASSES}>
              Canal de YouTube
            </label>
            <input
              id="youtube_canal"
              type="url"
              placeholder="https://youtube.com/..."
              {...register("youtube_canal")}
              className={INPUT_CLASSES}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div>
            <label htmlFor="youtube_video" className={LABEL_CLASSES}>
              Video de YouTube
            </label>
            <input
              id="youtube_video"
              type="url"
              placeholder="https://youtube.com/..."
              {...register("youtube_video")}
              className={INPUT_CLASSES}
            />
          </div>
          <div>
            <label htmlFor="facebook" className={LABEL_CLASSES}>
              Facebook
            </label>
            <input
              id="facebook"
              type="url"
              placeholder="https://facebook.com/..."
              {...register("facebook")}
              className={INPUT_CLASSES}
            />
          </div>


        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="instagram" className={LABEL_CLASSES}>
              Instagram
            </label>
            <input
              id="instagram"
              type="url"
              placeholder="https://instagram.com/..."
              {...register("instagram")}
              className={INPUT_CLASSES}
            />
          </div>

          <div>
            <label htmlFor="tiktok" className={LABEL_CLASSES}>
              TikTok
            </label>
            <input
              id="tiktok"
              type="text"
              placeholder="https://tiktok.com/@..."
              {...register("tiktok")}
              className={INPUT_CLASSES}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
          <FileUploadCampo
            id="foto"
            label="Imagen promocional"
            accept={FOTO_INPUT_ACCEPT}
            helpText={`JPG, PNG o WEBP. Máximo ${FOTO_MAX_SIZE_LABEL}.`}
            selectedFile={files.foto}
            error={fileErrors.foto}
            onSelect={(file) => handleFileChange("foto", file)}
          />

          <FileUploadCampo
            id="audio"
            label="Audio de canción"
            accept={AUDIO_INPUT_ACCEPT}
            helpText={`Solo MP3. Máximo ${AUDIO_MAX_SIZE_LABEL}.`}
            selectedFile={files.audio}
            error={fileErrors.audio}
            onSelect={(file) => handleFileChange("audio", file)}
          />
        </div>
      </section>

      <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-ink/10 pt-8 sm:flex-row">
        <p className="text-center text-xs text-slate-ink/65 sm:text-left">
          Revisaremos tu información y nos pondremos en contacto contigo.
        </p>

        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="inline-flex items-center gap-2 bg-[#f51e45] px-9 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-5px_rgba(245,30,69,0.5)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#d91236] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 cursor-pointer"
        >
          {isSubmitting && <FiLoader className="size-4 animate-spin" />}
          {isSubmitting ? "Enviando..." : "Enviar propuesta"}
        </button>
      </div>
    </form>
  );
}
