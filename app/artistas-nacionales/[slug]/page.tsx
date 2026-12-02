import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DetalleLanzamiento } from "@/components/artists/detalle-lanzamiento";
import { actionGetDetalle } from "@/actions/lanzamientos/action-get-detalle";

interface DetallePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: DetallePageProps): Promise<Metadata> {
  const { slug } = await params;
  const artist = await actionGetDetalle(slug);

  if (!artist) {
    return { title: "Artista no encontrado" };
  }

  const title = `${artist.nombre} — ${artist.cancion}`;
  return {
    title,
    description: artist.seo_descripcion,
    alternates: { canonical: `/artistas-nacionales/${artist.slug}` },
    openGraph: {
      title,
      description: artist.seo_descripcion,
      type: "music.song",
      images: [artist.foto_perfil],
      locale: "es_EC",
      url: `/artistas-nacionales/${artist.slug}`,
    },
    twitter: { card: "summary_large_image", images: [artist.foto_perfil] },
  };
}

export default async function ArtistaNacionalDetallePage({ params }: DetallePageProps) {
  const { slug } = await params;
  const artist = await actionGetDetalle(slug);

  if (!artist || artist.tipo !== "nacional") {
    notFound();
  }

  return <DetalleLanzamiento artist={artist} />;
}
