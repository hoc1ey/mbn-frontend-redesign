import Image from "next/image";
import { LuMapPin } from "react-icons/lu";
import type { EventItem } from "@/interfaces/events/interface-event";

interface EventCardProps {
  event: EventItem;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="card-dark group flex w-[70vw] shrink-0 snap-start flex-col overflow-hidden rounded-md sm:w-[44vw] md:w-[30%] lg:w-[23%]">
      <div className="relative aspect-[3/4] overflow-hidden bg-black">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 70vw, (max-width: 768px) 44vw, 23vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        <span className="eyebrow absolute left-3 top-3 bg-gold px-2 py-1 text-[10px] font-bold text-obsidian shadow-sm">
          {event.tag}
        </span>
        {event.date ? (
          <span className="display-xl absolute bottom-3 left-3 text-xl text-offwhite drop-shadow-md">
            {event.date}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between bg-[#f51e45] p-4 text-white">
        <div>
          <h3 className="display-xl text-xl leading-tight text-white md:text-2xl">
            {event.title}
          </h3>

          {event.venue ? (
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-white/85">
              <LuMapPin className="size-3.5 shrink-0 text-gold" />
              {event.venue}
            </p>
          ) : null}
        </div>

        {event.lineup ? (
          <div className="mt-3 border-t border-white/20 pt-3">
            <p className="line-clamp-2 text-xs font-medium leading-relaxed text-white/90">
              {event.lineup}
            </p>
          </div>
        ) : null}
      </div>
    </article>
  );
}
