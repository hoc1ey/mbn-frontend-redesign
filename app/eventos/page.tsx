import type { Metadata } from "next";
import { Suspense } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { EventosSkeleton } from "@/components/events/eventos-skeleton";
import { ListadoEventos } from "@/components/events/listado-eventos";

const TITLE = "Eventos MBN — Cartelera de Conciertos | MBN Ecuador";
const DESCRIPTION =
  "Cartelera de eventos musicales en Ecuador: conciertos MBN, festival Mis Bandas Nacionales y fechas en Guayaquil, Quito, Manta y Cuenca.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "eventos musicales Ecuador",
    "conciertos MBN",
    "festival Mis Bandas Nacionales",
    "cartelera de conciertos Ecuador",
  ],
  alternates: { canonical: "/eventos" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/eventos",
  },
  twitter: { card: "summary_large_image" },
};

interface EventosPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function EventosPage({ searchParams }: EventosPageProps) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-offwhite text-slate-ink">
      <SiteNav alwaysSolid />
      <Suspense fallback={<EventosSkeleton />}>
        <ListadoEventos searchParams={searchParams} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
