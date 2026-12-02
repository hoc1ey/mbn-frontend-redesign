import Image from "next/image";

import { LuTrophy } from "react-icons/lu";

import type { AwardGanador } from "@/interfaces/awards/interface-award-ganador";

interface GanadorCardProps {
  ganador: AwardGanador;
  anio: number;
}

export function GanadorCard({ ganador, anio }: GanadorCardProps) {
  return (
    <article className="card-dark group overflow-hidden rounded-xl shadow-sm font-lato">
      <div className="relative aspect-square w-full overflow-hidden bg-black/40">
        {ganador.foto_artista ? (
          <Image
            src={ganador.foto_artista}
            alt={`${ganador.nombre_artista} — ganador categoría ${ganador.categoria}, MBN Awards ${anio}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-offwhite/30">
            <LuTrophy className="size-10" />
          </div>
        )}
      </div>
      <div className="p-5">
        <span className="inline-block rounded-sm bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-obsidian shadow-sm">
          {ganador.categoria}
        </span>
        <h3 className="mt-3 text-lg font-bold uppercase tracking-wider text-offwhite">
          {ganador.nombre_artista}
        </h3>
        {ganador.descripcion && (
          <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-offwhite/70">
            {ganador.descripcion}
          </p>
        )}
      </div>
    </article>
  );
}
