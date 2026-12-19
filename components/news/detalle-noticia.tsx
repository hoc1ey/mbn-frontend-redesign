import Image from "next/image";
import Link from "next/link";
import { LuCalendarDays, LuMessageSquare, LuUserRound } from "react-icons/lu";

import { NoticiaComentarios } from "@/components/news/noticia-comentarios";
import { NoticiaNavPrevNext } from "@/components/news/noticia-nav-prev-next";
import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";
import { countComentarios } from "@/helpers/news/helper-comentario-arbol";
import { formatFechaNoticia } from "@/helpers/news/helper-fecha-noticia";
import type { NoticiaDetalle } from "@/interfaces/news/interface-comentario";

interface DetalleNoticiaProps {
  noticia: NoticiaDetalle;
}

export function DetalleNoticia({ noticia }: DetalleNoticiaProps) {
  const fechaLegible = formatFechaNoticia(noticia.fecha_publicacion);
  const totalComentarios = countComentarios(noticia.comentarios);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: noticia.titulo_publicacion,
    description: noticia.seo,
    image: [
      noticia.url_foto,
      ...(noticia.foto_secundaria ? [noticia.foto_secundaria] : []),
    ],
    datePublished: noticia.fecha_publicacion,
    author: { "@type": "Person", name: noticia.autor },
    publisher: {
      "@type": "Organization",
      name: "MBN Ecuador",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/news/${noticia.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "MBN News",
        item: `${SITE_URL}/news`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: noticia.titulo_publicacion,
        item: `${SITE_URL}/news/${noticia.slug}`,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-offwhite text-slate-ink">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[900px] px-5 pb-20 pt-8 md:px-8 md:pt-10">
        <section className="text-center">
          <Link
            href="/news"
            className="eyebrow inline-block rounded-sm bg-[#f51e45]/10 px-3 py-1 text-[10px] text-wine transition-colors hover:bg-[#f51e45] hover:text-white"
          >
            MBN News
          </Link>

          <PageHeading
            className="display-xl mt-4 font-lato text-3xl font-bold uppercase leading-[1.1] tracking-wider text-slate-ink sm:text-4xl md:text-5xl"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            {noticia.titulo_publicacion}
          </PageHeading>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-b border-slate-ink/10 pb-6 text-xs font-medium text-slate-ink/65 font-lato">
            <span className="flex items-center gap-1.5">
              <LuUserRound className="size-3.5 text-[#f51e45]" />
              Por {noticia.autor}
            </span>
            <span className="size-1 rounded-full bg-slate-ink/30" />
            <span className="flex items-center gap-1.5">
              <LuCalendarDays className="size-3.5 text-[#f51e45]" />
              <time dateTime={noticia.fecha_publicacion}>{fechaLegible}</time>
            </span>
            <span className="size-1 rounded-full bg-slate-ink/30" />
            <span className="flex items-center gap-1.5">
              <LuMessageSquare className="size-3.5 text-[#f51e45]" />
              {totalComentarios === 0
                ? "Sin comentarios"
                : `${totalComentarios} comentario${totalComentarios === 1 ? "" : "s"}`}
            </span>
          </div>

          {noticia.url_foto ? (
            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-ink/10 bg-white shadow-md">
              <Image
                src={noticia.url_foto}
                alt={`Fondo de cabecera — ${noticia.titulo_publicacion}`}
                width={1280}
                height={420}
                className="h-40 w-full object-cover sm:h-64"
                sizes="(max-width: 900px) 100vw, 900px"
              />
            </div>
          ) : null}
        </section>

        <section className="mt-12">
          <div
            className="text-base leading-relaxed text-slate-ink/85 md:text-lg [&>p]:mb-4 [&>p]:leading-relaxed [&>p>strong]:font-bold [&>p>strong]:text-slate-ink [&>blockquote]:my-6 [&>blockquote]:border-l-4 [&>blockquote]:border-[#f51e45] [&>blockquote]:font-serif [&>blockquote]:text-lg [&>blockquote]:italic [&>blockquote]:pl-5 [&>blockquote]:text-slate-ink/85 [&>p>em]:italic [&>ul]:my-4 [&>ul]:list-disc [&>ul]:pl-6 [&>ol]:my-4 [&>ol]:list-decimal [&>ol]:pl-6 [&>h2]:mt-8 [&>h2]:mb-3 [&>h2]:font-lato [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:uppercase [&>h3]:mt-6 [&>h3]:mb-2 [&>h3]:font-lato [&>h3]:text-xl [&>h3]:font-bold"
            dangerouslySetInnerHTML={{ __html: noticia.contenido }}
          />
        </section>

        {noticia.foto_secundaria ? (
          <div className="mx-auto mt-10 w-full md:w-3/4">
            <div className="overflow-hidden rounded-2xl border border-slate-ink/10 bg-white p-2 shadow-md">
              <Image
                src={noticia.foto_secundaria}
                alt={noticia.titulo_publicacion}
                width={1280}
                height={720}
                className="h-auto w-full rounded-xl object-contain"
                sizes="(max-width: 900px) 100vw, 675px"
              />
            </div>
          </div>
        ) : null}

        <NoticiaNavPrevNext
          slugAnterior={noticia.slug_noticia_anterior}
          slugSiguiente={noticia.slug_noticia_siguiente}
        />

        <NoticiaComentarios
          idNoticia={noticia.id}
          nodos={noticia.comentarios}
        />
      </main>

      <SiteFooter />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </div>
  );
}
