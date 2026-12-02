import { FiCheckCircle } from "react-icons/fi";

export function RegistroExito() {
  return (
    <div className="mt-14 rounded-3xl border border-slate-ink/10 bg-white p-10 text-center shadow-sm md:p-16">
      <FiCheckCircle className="mx-auto size-16 text-[#f51e45]" />
      <h2 className="mt-4 text-2xl font-lato text-slate-ink md:text-3xl">
        ¡Propuesta enviada con éxito!
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-ink/65">
        Revisaremos tu información artística y nos pondremos en contacto contigo vía correo o
        WhatsApp.
      </p>
    </div>
  );
}
