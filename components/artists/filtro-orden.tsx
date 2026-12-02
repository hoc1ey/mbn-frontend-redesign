"use client";

import { useRouter } from "next/navigation";

import { buildCatalogUrl } from "@/helpers/lanzamientos/helper-catalog-url";

interface FiltroOrdenProps {
  basePath: string;
  currentAnio: string;
  currentOrden: string;
}

export function FiltroOrden({
  basePath,
  currentAnio,
  currentOrden,
}: FiltroOrdenProps) {
  const router = useRouter();

  const handleChange = (value: string) => {
    const url = buildCatalogUrl(basePath, { page: 1, anio: currentAnio, orden: value });
    router.push(url, { scroll: false });
  };

  return (
    <select
      value={currentOrden}
      onChange={(e) => handleChange(e.target.value)}
      aria-label="Ordenar lanzamientos"
      className="cursor-pointer rounded-sm border border-offwhite/15 bg-black/40 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-offwhite focus:border-gold focus:outline-none font-lato"
    >
      <option value="desc">Más recientes</option>
      <option value="asc">Más antiguos</option>
    </select>
  );
}
