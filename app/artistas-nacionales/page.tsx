import type { Metadata } from "next";

import { ListadoLanzamientos } from "@/components/artists/listado-lanzamientos";

const TITLE = "Artistas Nacionales — Lanzamientos | MBN Ecuador";
const DESCRIPTION =
  "Catálogo de lanzamientos de artistas nacionales del Ecuador: sus canciones más recientes, fichas completas y audio de referencia en MBN Ecuador.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ["artistas nacionales ecuador", "música ecuatoriana", "lanzamientos MBN", "MBN Ecuador"],
  alternates: { canonical: "/artistas-nacionales" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/artistas-nacionales",
  },
  twitter: { card: "summary_large_image" },
};

export default function ArtistasNacionalesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <ListadoLanzamientos
      tipo="nacional"
      title="Artistas Nacionales"
      emptyMessage="Aún no hay lanzamientos en esta categoría"
      searchParams={searchParams}
    />
  );
}
