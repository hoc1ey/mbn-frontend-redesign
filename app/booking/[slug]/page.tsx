import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { BookingDetalleSkeleton } from "@/components/booking/booking-detalle-skeleton";
import { DetalleBooking } from "@/components/booking/detalle-booking";
import { actionGetDetalle } from "@/actions/booking/action-get-detalle";
import { stripHtml } from "@/helpers/lanzamientos/helper-artista-texto";

interface DetalleBookingPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: DetalleBookingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const booking = await actionGetDetalle(slug);

  if (!booking) {
    return { title: "Artista no encontrado" };
  }

  const fallbackDescription = stripHtml(booking.acerca_del_artista)
    .slice(0, 160)
    .trimEnd();
  const description = booking.seo_descripcion || fallbackDescription;
  const title = `${booking.nombre} — Contratación y Booking | MBN Ecuador`;

  return {
    title,
    description,
    keywords: [
      `contratar a ${booking.nombre}`,
      `booking ${booking.nombre}`,
      booking.genero_musica_artista,
      "MBN Ecuador",
    ].filter(Boolean),
    alternates: { canonical: `/booking/${booking.slug}` },
    openGraph: {
      title,
      description,
      type: "profile",
      images: [booking.foto_perfil],
      locale: "es_EC",
      url: `/booking/${booking.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      images: [booking.foto_perfil],
    },
  };
}

export default function BookingDetallePage({ params }: DetalleBookingPageProps) {
  return (
    <Suspense fallback={<BookingDetalleSkeleton />}>
      <BookingDetalleLoader params={params} />
    </Suspense>
  );
}

async function BookingDetalleLoader({ params }: DetalleBookingPageProps) {
  const { slug } = await params;
  const booking = await actionGetDetalle(slug);

  if (!booking) {
    notFound();
  }

  return <DetalleBooking booking={booking} />;
}
