import { BookingCard } from "@/components/booking/booking-card";
import { BuscadorBooking } from "@/components/booking/buscador-booking";
import { FiltroGeneros } from "@/components/booking/filtro-generos";
import { PaginacionBooking } from "@/components/booking/paginacion-booking";
import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { actionGetGeneros } from "@/actions/booking/action-get-generos";
import { actionGetListado } from "@/actions/booking/action-get-listado";
import type { BookingGeneroFilter } from "@/interfaces/booking/interface-booking";
import { SITE_URL } from "@/consts/site/const-site";

interface ListadoBookingProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ListadoBooking({ searchParams }: ListadoBookingProps) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const rawGenero = Array.isArray(params.genero) ? params.genero[0] : params.genero;
  const rawBusqueda = (Array.isArray(params.busqueda) ? params.busqueda[0] : params.busqueda) ?? "";

  const page =
    Number.isInteger(Number(rawPage)) && Number(rawPage) > 0 ? Number(rawPage) : 1;
  const genero = (rawGenero ?? "all") as BookingGeneroFilter;
  const busqueda = rawBusqueda.trim();

  const [listado, generos] = await Promise.all([
    actionGetListado({
      page,
      limit: 12,
      genero: genero === "all" ? null : genero,
      busqueda: busqueda || null,
    }),
    actionGetGeneros(),
  ]);

  const bookings = listado?.artistas ?? [];
  const pagination = listado?.pagination;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: bookings.map((booking, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "MusicGroup",
        name: booking.nombre,
        url: `${SITE_URL}/booking/${booking.slug}`,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-8 md:px-10 md:pt-12">
        <div className="flex flex-col gap-6 border-b border-offwhite/10 pb-6 md:flex-row md:items-end md:justify-between">
          <PageHeading
            className="mt-2 font-lato text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            Booking MBN
          </PageHeading>

          <div className="flex flex-wrap items-center gap-3">
            <BuscadorBooking currentBusqueda={busqueda} currentGenero={genero} />
          </div>
        </div>

        <div className="mt-6">
          <FiltroGeneros
            generos={generos}
            currentGenero={genero}
            currentBusqueda={busqueda}
          />
        </div>

        {bookings.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bookings.map((booking) => (
              <BookingCard key={booking.slug} booking={booking} />
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center font-lato text-sm font-semibold uppercase tracking-widest text-offwhite/50">
            {busqueda
              ? "No hay artistas para esta búsqueda."
              : "No hay artistas para este género."}
          </div>
        )}

        {pagination && pagination.total_pages > 1 && (
          <PaginacionBooking
            currentPage={pagination.actual_page}
            totalPages={pagination.total_pages}
            currentGenero={genero}
            currentBusqueda={busqueda}
          />
        )}
      </main>

      <SiteFooter />
      <JsonLd data={itemListJsonLd} />
    </div>
  );
}
