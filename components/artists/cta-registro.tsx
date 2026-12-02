import Link from "next/link";
import { LuArrowUpRight, LuPlus } from "react-icons/lu";

export function CtaRegistro() {
  return (
    <section className="mt-16 w-full border border-white bg-obsidian p-8 shadow-xs font-lato md:p-12 lg:p-14">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="mt-4 text-3xl tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[2.75rem] leading-[1.15]">
            ¿Tienes una propuesta musical que merece ser escuchada?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white md:text-base">
            Comparte tu perfil artístico, tu canción y tu material promocional. Estamos buscando nuevos
            talentos para sumar a nuestra vitrina y abrir nuevas oportunidades de difusión.
          </p>
        </div>

        <div className="shrink-0">
          <Link
            href="/artistas/registro"
            className="group inline-flex items-center gap-2 bg-[#f51e45] px-7 py-4 text-sm text-white shadow-[0_12px_24px_-6px_rgba(245,30,69,0.55)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#d91236] cursor-pointer"
          >
            <LuPlus className="size-4" strokeWidth={2.5} />
            <span>Registrate como artista</span>
            <LuArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
