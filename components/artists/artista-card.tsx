import Image from "next/image";
import Link from "next/link";

import type { LanzamientoItem } from "@/interfaces/lanzamientos/interface-lanzamiento";
import { buildCatalogDetailUrl } from "@/helpers/lanzamientos/helper-catalog-detail-url";

interface ArtistaCardProps {
  artist: LanzamientoItem;
}

export function ArtistaCard({ artist }: ArtistaCardProps) {
  const yearBadge = artist.fecha_estreno.match(/\d{4}/)?.[0] ?? artist.fecha_estreno;

  return (
    <Link
      href={buildCatalogDetailUrl(artist.tipo, artist.slug)}
      className="block"
      aria-label={`Ver lanzamiento de ${artist.nombre}`}
    >
      <div className="card-dark group relative aspect-square cursor-pointer overflow-hidden rounded-md font-lato">
        <Image
          src={artist.foto}
          alt={`Retrato de ${artist.nombre}`}
          width={768}
          height={768}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className="size-full object-cover grayscale-[25%] transition-all duration-500 group-hover:scale-[1.05] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />

        {yearBadge && (
          <span className="eyebrow absolute right-3 top-3 border border-offwhite/20 bg-obsidian/70 px-2 py-0.5 text-[10px] text-offwhite/80 backdrop-blur-xs">
            {yearBadge}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-lg font-bold text-offwhite md:text-xl">
            {artist.nombre}
          </p>
          <p className="eyebrow mt-1 truncate text-[11px] text-offwhite/60">
            {artist.cancion} · {artist.pais}
          </p>
        </div>
      </div>
    </Link>
  );
}
