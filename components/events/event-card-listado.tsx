import Link from "next/link";
import Image from "next/image";
import { LuCalendar, LuMapPin, LuTicket } from "react-icons/lu";

import type { EventItem } from "@/interfaces/events/interface-event";

interface EventCardListadoProps {
  event: EventItem;
  itemNumber: string;
  isReversed: boolean;
}

export function EventCardListado({ event, itemNumber, isReversed }: EventCardListadoProps) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-slate-ink/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl md:grid md:grid-cols-2 md:h-80 font-lato">
      <div
        className={`relative h-60 w-full overflow-hidden md:h-full ${
          isReversed ? "md:order-2" : "md:order-1"
        }`}
      >
        <Image
          src={event.image}
          alt={`${event.title} — ${event.tag}${event.venue ? ` en ${event.venue}` : ""}`}
          fill
          sizes="(max-width: 768px) 100vw, 650px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="eyebrow absolute left-4 top-4 bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-obsidian shadow-sm">
          {event.tag}
        </span>
      </div>

      <div
        className={`relative flex flex-col justify-between p-6 md:p-8 ${
          isReversed ? "md:order-1" : "md:order-2"
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute right-6 top-4 select-none text-6xl font-black text-slate-ink/5"
        >
          {itemNumber}
        </span>

        <div>
          {(event.date || event.venue) ? (
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-ink/65">
              {event.date ? (
                <span className="flex items-center gap-1.5 font-bold text-[#f51e45]">
                  <LuCalendar className="size-3.5" />
                  {event.date}
                </span>
              ) : null}
              {event.venue ? (
                <span className="flex items-center gap-1.5">
                  <LuMapPin className="size-3.5 text-slate-ink/40" />
                  {event.venue}
                </span>
              ) : null}
            </div>
          ) : null}

          <h2 className="display-xl mt-3 max-w-sm text-2xl font-bold uppercase leading-tight tracking-wide text-slate-ink md:text-3xl">
            {event.title}
          </h2>

          {event.lineup ? (
            <div className="mt-4 border-t border-slate-ink/10 pt-4">
              <p className="eyebrow text-[10px] font-bold uppercase tracking-widest text-slate-ink/40">
                Descripción
              </p>
              <p className="mt-1.5 line-clamp-2 text-xs font-semibold text-slate-ink/85 md:text-sm">
                {event.lineup}
              </p>
            </div>
          ) : null}
        </div>

        <div className="relative z-10 mt-6 flex justify-center border-t border-slate-ink/10 pt-5">
          <Link
            href="/#contacto"
            className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-8 py-3 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-crimson hover:gap-3"
          >
            <LuTicket className="size-4" />
            Para más información Contáctanos
          </Link>
        </div>
      </div>
    </article>
  );
}
