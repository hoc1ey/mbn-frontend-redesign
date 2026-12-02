import Image from "next/image";
import Link from "next/link";

import type { BookingListItem } from "@/interfaces/booking/interface-booking";

interface BookingCardProps {
  booking: BookingListItem;
}

export function BookingCard({ booking }: BookingCardProps) {
  return (
    <Link
      href={`/booking/${booking.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-offwhite/10 bg-black/40 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,0.5)]"
      aria-label={`Ver ficha de booking de ${booking.nombre}`}
    >
      <div className="relative aspect-square overflow-hidden border-b border-offwhite/5">
        <Image
          src={booking.foto}
          alt={`Foto de ${booking.nombre}, artista de booking de MBN`}
          width={768}
          height={768}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5 font-lato">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#f51e45]">
          {booking.genero_musica}
        </span>
        <h3 className="mt-2 text-2xl font-bold uppercase tracking-wide text-offwhite transition-colors group-hover:text-gold">
          {booking.nombre}
        </h3>
      </div>
    </Link>
  );
}
