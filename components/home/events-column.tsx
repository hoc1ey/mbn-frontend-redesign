import { EventCard } from "@/components/events/event-card";
import type { CarteleraItem } from "@/interfaces/inicio/interface-inicio";

interface EventsColumnProps {
  cartelera: CarteleraItem[];
}

export function EventsColumn({ cartelera }: EventsColumnProps) {
  if (cartelera.length === 0) {
    return null;
  }

  return (
    <section
      id="shows"
      className="relative overflow-hidden bg-obsidian py-16 md:py-24"
    >
      <div className="pointer-events-none absolute left-1/3 top-0 size-[26rem] rounded-full bg-cobalt/20 blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-8 flex flex-col items-center justify-center px-5 md:px-10">
          <h2 className="font-lato text-xl font-black uppercase tracking-wider text-offwhite md:text-4xl">
            Cartelera Cultural MBN
          </h2>
        </div>

        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:px-10">
          {cartelera.map((item) => (
            <EventCard
              key={item.car_id}
              event={{
                title: item.titulo,
                date: item.fecha,
                venue: item.lugar,
                lineup: "",
                image: item.foto,
                tag: "MBN",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
