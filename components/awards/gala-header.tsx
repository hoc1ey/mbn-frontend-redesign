import Image from "next/image";

import { PageHeading } from "@/components/common/page-heading";

interface GalaHeaderProps {
  anio: number;
  titulo: string;
  foto: string;
  descripcion?: string;
  eyebrow?: string;
}

export function GalaHeader({
  anio,
  titulo,
  foto,
  descripcion,
  eyebrow = "Edición Oficial",
}: GalaHeaderProps) {
  return (
    <header className="relative overflow-hidden rounded-b-2xl border-b border-offwhite/10">
      {foto ? (
        <Image
          src={foto}
          alt={`Gala MBN Awards ${anio}`}
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/30" />

      <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center justify-center border-b border-offwhite/10 px-5 pb-8 pt-12 md:pt-32 text-center md:px-10 md:pb-10">
        <span className="text-sm font-bold uppercase tracking-widest text-[#f51e45] font-lato">
          {eyebrow}
        </span>
        <PageHeading
          className="display-xl mt-2 text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl"
          style={{ WebkitTextStroke: "0.8px currentColor" }}
        >
          {titulo}
        </PageHeading>
        {descripcion ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/70 md:text-base font-lato">
            {descripcion}
          </p>
        ) : null}
        <span className="mt-4 rounded-sm bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-obsidian shadow-sm font-lato">
          Gala {anio}
        </span>
      </div>
    </header>
  );
}
