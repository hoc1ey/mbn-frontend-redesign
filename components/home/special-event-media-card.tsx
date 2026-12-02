import Image from "next/image";
import Link from "next/link";
import { LuCalendarDays, LuArrowUpRight } from "react-icons/lu";

import type { EventoEspecialCard } from "@/interfaces/inicio/interface-inicio";

const PRIMARY_BUTTON_CLASSES =
  "eyebrow flex items-center justify-center gap-1 rounded-sm bg-offwhite/10 px-2 py-2 text-[10px] font-bold uppercase tracking-wider text-offwhite transition-colors hover:bg-offwhite/20";

const TICKET_BUTTON_CLASSES =
  "eyebrow flex items-center justify-center gap-1 rounded-sm bg-gold px-2 py-2 text-[10px] font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-yellow-500";

interface SpecialEventMediaCardProps {
  event: EventoEspecialCard;
}

export function SpecialEventMediaCard({ event }: SpecialEventMediaCardProps) {
  return (
    <article className="card-dark flex flex-col justify-between overflow-hidden rounded-sm p-4 font-lato">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="eyebrow bg-wine px-2 py-0.5 font-bold text-white">
            Evento Especial
          </span>
          <LuCalendarDays className="size-4 text-offwhite/60" />
        </div>

        <Link
          href="/evento-especial"
          aria-label={`Ver evento especial ${event.titulo}`}
          className="group relative block aspect-[16/10] overflow-hidden rounded-sm bg-black"
        >
          <Image
            src={event.foto}
            alt={event.titulo}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
        </Link>

        <h3 className="mt-3 line-clamp-2 text-lg font-bold uppercase leading-tight tracking-wide text-offwhite">
          <Link
            href="/evento-especial"
            className="transition-colors hover:text-gold"
          >
            {event.titulo}
          </Link>
        </h3>
      </div>

      <div
        className={`mt-5 grid gap-2 border-t border-offwhite/10 pt-5 ${
          event.link2 ? "grid-cols-2" : "grid-cols-1"
        }`}
      >
        <Link href="/evento-especial" className={PRIMARY_BUTTON_CLASSES}>
          Leer Más
          <LuArrowUpRight className="size-3" />
        </Link>

        {event.link2 ? (
          <a
            href={event.link2}
            target="_blank"
            rel="noopener noreferrer"
            className={TICKET_BUTTON_CLASSES}
          >
            Regístrate
            <LuArrowUpRight className="size-3" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
