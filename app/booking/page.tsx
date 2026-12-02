import type { Metadata } from "next";
import { Suspense } from "react";

import { BookingSkeleton } from "@/components/booking/booking-skeleton";
import { ListadoBooking } from "@/components/booking/listado-booking";

const TITLE = "Booking de Artistas — Contrata Talentos | MBN Ecuador";
const DESCRIPTION =
  "Catálogo de artistas de booking de MBN Ecuador: contrata talentos nacionales e internacionales para eventos, festivales y conciertos. Búsqueda por género y fichas completas.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "booking de artistas",
    "contratar artistas ecuador",
    "artistas para eventos",
    "talentos para festivales",
    "MBN Ecuador booking",
  ],
  alternates: { canonical: "/booking" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/booking",
  },
  twitter: { card: "summary_large_image" },
};

export default function BookingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<BookingSkeleton />}>
      <ListadoBooking searchParams={searchParams} />
    </Suspense>
  );
}
