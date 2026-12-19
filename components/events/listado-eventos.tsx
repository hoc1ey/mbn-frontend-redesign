import { actionGetEventos } from "@/actions/eventos/action-get-eventos";
import { EventCardListado } from "@/components/events/event-card-listado";
import { PaginacionEventos } from "@/components/events/paginacion-eventos";
import { PageHeading } from "@/components/common/page-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { EVENTS_ITEMS_PER_PAGE } from "@/consts/events/const-limits";
import { SITE_URL } from "@/consts/site/const-site";
import { parseEventDateToIso } from "@/helpers/events/helper-fecha-evento";

interface ListadoEventosProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ListadoEventos({ searchParams }: ListadoEventosProps) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const currentPage =
    Number.isInteger(Number(rawPage)) && Number(rawPage) > 0 ? Number(rawPage) : 1;

  const events = await actionGetEventos();

  const totalPages = Math.max(1, Math.ceil(events.length / EVENTS_ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * EVENTS_ITEMS_PER_PAGE;
  const currentEvents = events.slice(startIndex, startIndex + EVENTS_ITEMS_PER_PAGE);

  const eventsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.map((event, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Event",
        name: event.title,
        image: event.image.startsWith("http")
          ? event.image
          : `${SITE_URL}${event.image}`,
        ...(event.date
          ? { startDate: parseEventDateToIso(event.date) ?? undefined }
          : {}),
        ...(event.venue
          ? { location: { "@type": "Place", name: event.venue } }
          : {}),
        description: event.lineup,
      },
    })),
  };

  return (
    <>
      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
        <div className="border-b border-slate-ink/15 pb-8">
          <PageHeading
            className="display-xl mt-2 text-center font-lato text-4xl font-bold uppercase tracking-wider text-slate-ink md:text-6xl"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            Eventos MBN
          </PageHeading>
        </div>

        {currentEvents.length > 0 ? (
          <div className="mt-12 space-y-12">
            {currentEvents.map((event, index) => {
              const globalIndex = startIndex + index;
              const isReversed = globalIndex % 2 !== 0;
              const itemNumber = String(globalIndex + 1).padStart(2, "0");

              return (
                <EventCardListado
                  key={`${event.title}-${globalIndex}`}
                  event={event}
                  itemNumber={itemNumber}
                  isReversed={isReversed}
                />
              );
            })}
          </div>
        ) : (
          <div className="mt-20 text-center font-lato text-sm font-semibold uppercase tracking-widest text-slate-ink/50">
            No hay eventos programados en este momento.
          </div>
        )}

        {totalPages > 1 && (
          <PaginacionEventos currentPage={safePage} totalPages={totalPages} />
        )}
      </main>

      <JsonLd data={eventsJsonLd} />
    </>
  );
}
