"use client";

import { useRouter } from "next/navigation";

import { buildCatalogUrl } from "@/helpers/lanzamientos/helper-catalog-url";

interface FiltroAniosProps {
  basePath: string;
  years: number[];
  currentAnio: string;
  currentOrden: string;
}

export function FiltroAnios({
  basePath,
  years,
  currentAnio,
  currentOrden,
}: FiltroAniosProps) {
  const router = useRouter();

  const handleChange = (value: string) => {
    const url = buildCatalogUrl(basePath, { page: 1, anio: value, orden: currentOrden });
    router.push(url, { scroll: false });
  };

  return (
    <select
      value={currentAnio}
      onChange={(e) => handleChange(e.target.value)}
      aria-label="Filtrar por año"
      className="cursor-pointer rounded-sm border border-offwhite/15 bg-black/40 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-offwhite focus:border-gold focus:outline-none font-lato"
    >
      <option value="all">Todos los Años</option>
      {years.length === 0 && <option value="all" disabled>Cargando...</option>}
      {years.map((year) => (
        <option key={year} value={year}>
          {year}
        </option>
      ))}
    </select>
  );
}
