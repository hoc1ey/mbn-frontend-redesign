import Image from "next/image";
import Link from "next/link";

import type { LanzamientoDestacado } from "@/interfaces/inicio/interface-inicio";

interface ArtistCardMiniProps {
  artist: LanzamientoDestacado;
}

export function ArtistCardMini({ artist }: ArtistCardMiniProps) {
  return (
    <Link
      href={`/artistas-${artist.tipo}es/${artist.slug}`}
      aria-label={`Ver lanzamiento de ${artist.nombre}`}
      className="group relative flex aspect-square w-[48vw] shrink-0 cursor-pointer overflow-hidden rounded-sm sm:w-[32vw] md:w-[24vw] lg:w-[16.4vw]"
    >
      <Image
        src={artist.foto}
        alt={`Foto de ${artist.nombre}`}
        fill
        sizes="(max-width: 640px) 48vw, (max-width: 768px) 32vw, (max-width: 1024px) 24vw, 16.4vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-80" />
      <div className="absolute bottom-0 left-0 flex w-full flex-col justify-end p-4">
        <h3 className="font-lato text-xl font-bold text-white drop-shadow-md md:text-2xl">
          {artist.nombre}
        </h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-gold drop-shadow-sm md:text-xs">
          {artist.cancion || "Nuevo Lanzamiento"}
        </p>
      </div>
    </Link>
  );
}
