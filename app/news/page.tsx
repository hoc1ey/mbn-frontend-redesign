import type { Metadata } from "next";
import { Suspense } from "react";

import { ListadoNoticias } from "@/components/news/listado-noticias";
import { NoticiasSkeleton } from "@/components/news/noticias-skeleton";

const TITLE = "MBN News — Noticias de Música Ecuatoriana | MBN Ecuador";
const DESCRIPTION =
  "Noticias de música ecuatoriana, lanzamientos, entrevistas e industria musical. Editorial, lenguaje de escena y cubrimiento del circuito nacional desde MBN Ecuador.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "noticias música ecuatoriana",
    "lanzamientos musicales ecuador",
    "industria musical ecuador",
    "entrevistas artistas ecuatorianos",
    "MBN News",
  ],
  alternates: { canonical: "/news" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/news",
  },
  twitter: { card: "summary_large_image" },
};

export default function NewsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<NoticiasSkeleton />}>
      <ListadoNoticias searchParams={searchParams} />
    </Suspense>
  );
}
