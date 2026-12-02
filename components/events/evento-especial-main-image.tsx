import Image from "next/image";

import type { SpecialEventItem } from "@/interfaces/events/interface-event";

interface EventoEspecialMainImageProps {
  event: SpecialEventItem;
}

export function EventoEspecialMainImage({
  event,
}: EventoEspecialMainImageProps) {
  if (!event.mainPhoto) {
    return null;
  }

  return (
    <section className="mt-10">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-offwhite/10 bg-black/40">
        <Image
          src={event.mainPhoto}
          alt={`Foto principal del evento ${event.title}`}
          fill
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/25 via-transparent to-transparent" />
      </div>
    </section>
  );
}
