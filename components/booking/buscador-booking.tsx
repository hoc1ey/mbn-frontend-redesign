"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LuSearch } from "react-icons/lu";

import { buildBookingUrl } from "@/helpers/booking/helper-booking-url";

interface BuscadorBookingProps {
  currentBusqueda: string;
  currentGenero: string;
}

const DEBOUNCE_MS = 300;

export function BuscadorBooking({
  currentBusqueda,
  currentGenero,
}: BuscadorBookingProps) {
  const router = useRouter();
  const [value, setValue] = useState(currentBusqueda);
  const [lastSyncedBusqueda, setLastSyncedBusqueda] = useState(currentBusqueda);

  if (currentBusqueda !== lastSyncedBusqueda) {
    setLastSyncedBusqueda(currentBusqueda);
    setValue(currentBusqueda);
  }

  useEffect(() => {
    if (value === currentBusqueda) return;

    const timeout = setTimeout(() => {
      router.push(
        buildBookingUrl(
          { page: 1, genero: currentGenero, busqueda: currentBusqueda },
          { busqueda: value.trim() },
        ),
        { scroll: false },
      );
    }, DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [value, currentBusqueda, currentGenero, router]);

  return (
    <label className="relative block font-lato">
      <span className="sr-only">Buscar artista de booking</span>
      <LuSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-offwhite/50" />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Buscar por nombre o descripción…"
        className="w-full cursor-text rounded-sm border border-offwhite/15 bg-black/40 py-2.5 pl-9 pr-4 text-xs font-bold uppercase tracking-wider text-offwhite placeholder:text-offwhite/40 focus:border-gold focus:outline-none md:w-72"
      />
    </label>
  );
}
