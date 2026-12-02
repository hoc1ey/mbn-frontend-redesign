"use client";

import { useRouter } from "next/navigation";

import { buildAwardsUrl } from "@/helpers/awards/helper-awards-url";

interface FiltroAniosProps {
  basePath: string;
  years: string[];
  currentAnio: string;
}

export function FiltroAnios({ basePath, years, currentAnio }: FiltroAniosProps) {
  const router = useRouter();

  const handleClick = (year: string) => {
    const url = buildAwardsUrl({ basePath, anio: year });
    router.push(url, { scroll: false });
  };

  return (
    <div
      role="group"
      aria-label="Filtrar por año"
      className="no-scrollbar mx-auto mt-12 flex w-full max-w-4xl gap-2 overflow-x-auto rounded-full border border-offwhite/10 bg-black/40 p-2 shadow-sm backdrop-blur-md"
    >
      {["all", ...years].map((year) => (
        <button
          key={year}
          type="button"
          onClick={() => handleClick(year)}
          aria-pressed={currentAnio === year}
          className={`flex-shrink-0 cursor-pointer rounded-full px-6 py-2 text-[11px] font-bold uppercase tracking-widest transition-all font-lato ${
            currentAnio === year
              ? "bg-[#f51e45] text-white shadow-md"
              : "text-offwhite/60 hover:bg-white/5 hover:text-white"
          }`}
        >
          {year === "all" ? "Todos" : year}
        </button>
      ))}
    </div>
  );
}
