import { LuCalendarDays, LuMapPin } from "react-icons/lu";

import { PageHeading } from "@/components/common/page-heading";
import type { SpecialEventItem } from "@/interfaces/events/interface-event";

interface EventoEspecialHeroProps {
  event: SpecialEventItem;
}

export function EventoEspecialHero({ event }: EventoEspecialHeroProps) {
  return (
    <section className="flex flex-col items-center justify-center text-center">
      <p className="eyebrow text-[10px] font-bold uppercase tracking-widest text-gold">
        {event.tag}
      </p>

      <PageHeading className="display-xl mt-2 text-5xl font-bold uppercase tracking-wider text-offwhite drop-shadow-md md:text-7xl lg:text-8xl">
        {event.title}
      </PageHeading>

      {event.date || event.location ? (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 font-lato text-xs font-semibold text-offwhite/80 md:text-sm">
          {event.date ? (
            <span className="flex items-center gap-1.5">
              <LuCalendarDays className="size-4 text-gold" />
              {event.date}
            </span>
          ) : null}
          {event.date && event.location ? (
            <span className="size-1 rounded-full bg-offwhite/30" aria-hidden="true" />
          ) : null}
          {event.location ? (
            <span className="flex items-center gap-1.5">
              <LuMapPin className="size-4 text-gold" />
              {event.location}
            </span>
          ) : null}
        </div>
      ) : null}

    </section>
  );
}
