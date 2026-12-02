import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GalaDetalle } from "@/components/awards/gala-detalle";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { actionGetDetalle } from "@/actions/awards/action-get-detalle";

interface GalaPageProps {
  params: Promise<{ anio: string }>;
}

export async function generateMetadata({ params }: GalaPageProps): Promise<Metadata> {
  const { anio } = await params;
  const gala = await actionGetDetalle(anio);

  if (!gala) {
    return { title: "Gala no encontrada" };
  }

  const title = `${gala.alt} | MBN Awards`;
  const description = `Galería de fotos de ${gala.alt}, la gala de los Premios Mis Bandas Nacionales.`;
  const canonicalPath = `/awards/${encodeURIComponent(anio)}`;

  return {
    title,
    description,
    keywords: [
      `MBN Awards ${gala.anio}`,
      "premios música ecuatoriana",
      `galería MBN Awards ${gala.anio}`,
      gala.alt,
    ],
    alternates: { canonical: canonicalPath },
    openGraph: {
      title,
      description,
      type: "article",
      locale: "es_EC",
      url: canonicalPath,
      images: gala.fotos.length > 0 ? [gala.fotos[0]] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      images: gala.fotos.length > 0 ? [gala.fotos[0]] : undefined,
    },
  };
}

export default async function GalaPage({ params }: GalaPageProps) {
  const { anio } = await params;
  const gala = await actionGetDetalle(anio);

  if (!gala) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite selection:bg-[#f51e45] selection:text-white">
      <SiteNav alwaysSolid />
      <GalaDetalle gala={gala} identificador={anio} />
      <SiteFooter />
    </div>
  );
}
