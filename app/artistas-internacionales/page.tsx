import type { Metadata } from "next";

import { ListadoLanzamientos } from "@/components/artists/listado-lanzamientos";

const TITLE = "Artistas Internacionales — Lanzamientos | MBN Ecuador";
const DESCRIPTION =
  "Catálogo de lanzamientos de artistas internacionales en el circuito MBN: canciones recientes, fichas completas y audio de referencia.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["artistas internacionales", "lanzamientos internacionales", "MBN Ecuador", "booking internacional"],
  alternates: { canonical: "/artistas-internacionales" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/artistas-internacionales",
  },
  twitter: { card: "summary_large_image" },
};

export default function ArtistasInternacionalesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ListadoLanzamientos
      tipo="internacional"
      title="Artistas Internacionales"
      emptyMessage="Aún no hay lanzamientos en esta categoría"
      searchParams={searchParams}
    />
  );
}
