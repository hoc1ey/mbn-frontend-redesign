import Link from "next/link";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

interface NoticiaNavPrevNextProps {
  slugAnterior: string | null;
  slugSiguiente: string | null;
}

export function NoticiaNavPrevNext({
  slugAnterior,
  slugSiguiente,
}: NoticiaNavPrevNextProps) {
  if (!slugAnterior && !slugSiguiente) return null;

  return (
    <nav
      aria-label="Navegación entre noticias"
      className="mt-14 border-t border-slate-ink/15 pt-8"
    >
      <div className="grid grid-cols-2 gap-4">
        {slugAnterior ? (
          <Link
            href={`/news/${slugAnterior}`}
            className="group flex items-center gap-3 rounded-xl border border-slate-ink/10 bg-white p-5 shadow-sm transition-colors hover:border-[#f51e45]/40"
          >
            <LuArrowLeft className="size-4 shrink-0 text-[#f51e45]" />
            <span>
              <span className="eyebrow block pb-1 text-[10px] text-slate-ink/50">
                Nota anterior
              </span>
              <span className="font-lato text-sm font-bold text-slate-ink transition-colors group-hover:text-[#f51e45]">
                Ver la noticia anterior
              </span>
            </span>
          </Link>
        ) : (
          <span />
        )}

        {slugSiguiente ? (
          <Link
            href={`/news/${slugSiguiente}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-slate-ink/10 bg-white p-5 text-right shadow-sm transition-colors hover:border-[#f51e45]/40"
          >
            <span>
              <span className="eyebrow block pb-1 text-[10px] text-slate-ink/50">
                Nota siguiente
              </span>
              <span className="font-lato text-sm font-bold text-slate-ink transition-colors group-hover:text-[#f51e45]">
                Ver la noticia siguiente
              </span>
            </span>
            <LuArrowRight className="size-4 shrink-0 text-[#f51e45]" />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
