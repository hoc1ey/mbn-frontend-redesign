import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LuLoaderCircle } from "react-icons/lu";

import { DetalleNoticia } from "@/components/news/detalle-noticia";
import { actionGetDetalle } from "@/actions/news/action-get-detalle";
import { stripHtml } from "@/helpers/lanzamientos/helper-artista-texto";

interface DetalleNoticiaPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: DetalleNoticiaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await actionGetDetalle(slug);

  if (!noticia) {
    return { title: "Nota no encontrada" };
  }

  const fallbackDescription = stripHtml(noticia.contenido).slice(0, 160).trimEnd();
  const description = noticia.seo || fallbackDescription;
  const title = `${noticia.titulo_publicacion} | MBN News`;
  const images = [
    noticia.url_foto,
    ...(noticia.foto_secundaria ? [noticia.foto_secundaria] : []),
  ];

  return {
    title: { absolute: title },
    description,
    keywords: [
      noticia.titulo_publicacion,
      `noticias ${noticia.titulo_publicacion.toLowerCase()}`,
      "música ecuatoriana",
      "MBN News",
    ],
    alternates: { canonical: `/news/${noticia.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/news/${noticia.slug}`,
      locale: "es_EC",
      publishedTime: noticia.fecha_publicacion,
      images,
      authors: [noticia.autor],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export default function DetalleNoticiaPage({ params }: DetalleNoticiaPageProps) {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center bg-offwhite text-slate-ink">
        <LuLoaderCircle className="size-8 animate-spin text-wine" aria-label="Cargando noticia" />
      </div>
    }>
      <DetalleNoticiaLoader params={params} />
    </Suspense>
  );
}

async function DetalleNoticiaLoader({ params }: DetalleNoticiaPageProps) {
  const { slug } = await params;
  const noticia = await actionGetDetalle(slug);

  if (!noticia) {
    notFound();
  }

  return <DetalleNoticia noticia={noticia} />;
}
