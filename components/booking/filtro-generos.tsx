"use client";

import { useRouter } from "next/navigation";
import { LuX } from "react-icons/lu";

import type { BookingGeneroOption } from "@/interfaces/booking/interface-booking";
import {
  BOOKING_BASE_PATH,
  buildBookingUrl,
} from "@/helpers/booking/helper-booking-url";

interface FiltroGenerosProps {
  generos: BookingGeneroOption[];
  currentGenero: string;
  currentBusqueda: string;
}

const ALL_VALUE = "all";

export function FiltroGeneros({
  generos,
  currentGenero,
  currentBusqueda,
}: FiltroGenerosProps) {
  const router = useRouter();

  const isActive = (value: string) =>
    value === ALL_VALUE ? currentGenero === ALL_VALUE : currentGenero === value;

  const handleChange = (value: string) => {
    const next = value === currentGenero ? ALL_VALUE : value;
    router.push(
      buildBookingUrl(
        { page: 1, genero: currentGenero, busqueda: currentBusqueda },
        { genero: next },
      ),
      { scroll: false },
    );
  };

  const handleClear = () => {
    router.push(BOOKING_BASE_PATH, { scroll: false });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 font-lato">
      <button
        type="button"
        onClick={() => handleChange(ALL_VALUE)}
        aria-pressed={isActive(ALL_VALUE)}
        className={`cursor-pointer rounded-sm border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
          isActive(ALL_VALUE)
            ? "border-gold bg-gold text-obsidian"
            : "border-offwhite/15 bg-black/40 text-offwhite hover:border-gold"
        }`}
      >
        Todos
      </button>

      {generos.map((genero) => (
        <button
          key={genero.value}
          type="button"
          onClick={() => handleChange(genero.value)}
          aria-pressed={isActive(genero.value)}
          className={`cursor-pointer rounded-sm border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
            isActive(genero.value)
              ? "border-gold bg-gold text-obsidian"
              : "border-offwhite/15 bg-black/40 text-offwhite hover:border-gold"
          }`}
        >
          {genero.title}
        </button>
      ))}

      {(currentGenero !== ALL_VALUE || currentBusqueda) && (
        <button
          type="button"
          onClick={handleClear}
          className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-sm border border-offwhite/15 px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-offwhite/70 transition-colors hover:border-[#f51e45] hover:text-[#f51e45]"
          aria-label="Limpiar filtros"
        >
          <LuX className="size-3" /> Limpiar
        </button>
      )}
    </div>
  );
}
