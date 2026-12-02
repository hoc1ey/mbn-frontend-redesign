import Link from "next/link";

import { NewsCard } from "@/components/news/news-card";
import type { UltimaNoticiaItem } from "@/interfaces/inicio/interface-inicio";

interface NewsGridProps {
  noticias: UltimaNoticiaItem[];
}

export function NewsGrid({ noticias }: NewsGridProps) {
  if (noticias.length === 0) {
    return null;
  }

  return (
    <section id="news" className="torn-edge relative -mt-3 bg-offwhite py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-4 border-b border-slate-ink/12 pb-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-lato text-xl font-black uppercase tracking-wider text-slate-ink md:text-4xl">
            MBN News
          </h2>
          <Link
            href="/news"
            className="eyebrow w-fit border-b border-wine pb-1 text-[10px] uppercase text-wine transition-colors hover:text-slate-ink"
          >
            Todas las notas
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {noticias.slice(0, 3).map((noticia) => (
            <NewsCard
              key={noticia.id}
              slug={noticia.slug}
              image={noticia.foto}
              title={noticia.titulo}
              date={noticia.fecha_publicacion}
              excerpt={noticia.seo_descripcion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
