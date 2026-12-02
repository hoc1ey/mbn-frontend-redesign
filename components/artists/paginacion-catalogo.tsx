import Link from "next/link";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { buildCatalogUrl } from "@/helpers/lanzamientos/helper-catalog-url";

interface PaginacionCatalogoProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  currentAnio: string;
  currentOrden: string;
}

const BASE_BUTTON =
  "flex h-9 w-9 items-center justify-center rounded-md border text-sm font-semibold transition-colors";
const ACTIVE = "bg-[#f51e45] text-white border-[#f51e45]";
const INACTIVE = "border-offwhite/20 hover:bg-white/10 text-offwhite";
const DISABLED = "border-offwhite/10 text-offwhite/30 cursor-not-allowed";

export function PaginacionCatalogo({
  currentPage,
  totalPages,
  basePath,
  currentAnio,
  currentOrden,
}: PaginacionCatalogoProps) {
  const href = (page: number) =>
    buildCatalogUrl(basePath, { page, anio: currentAnio, orden: currentOrden });

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav
      aria-label="Paginación del catálogo"
      className="mt-14 flex flex-col items-center justify-center gap-6 text-offwhite sm:flex-row font-lato"
    >
      <div className="flex items-center gap-2">
        {currentPage === 1 ? (
          <span className={`${BASE_BUTTON} ${DISABLED}`} aria-disabled="true">
            <LuChevronLeft className="size-4" />
          </span>
        ) : (
          <Link href={href(currentPage - 1)} scroll className={`${BASE_BUTTON} ${INACTIVE}`} aria-label="Página anterior">
            <LuChevronLeft className="size-4" />
          </Link>
        )}

        {pages.map((page, index) =>
          typeof page === "number" ? (
            <Link
              key={`${page}-${index}`}
              href={href(page)}
              scroll
              className={`${BASE_BUTTON} ${currentPage === page ? ACTIVE : INACTIVE}`}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page}
            </Link>
          ) : (
            <span
              key={`ellipsis-${index}`}
              className="px-1 text-sm tracking-widest text-offwhite/50"
            >
              ...
            </span>
          ),
        )}

        {currentPage === totalPages ? (
          <span className={`${BASE_BUTTON} ${DISABLED}`} aria-disabled="true">
            <LuChevronRight className="size-4" />
          </span>
        ) : (
          <Link href={href(currentPage + 1)} scroll className={`${BASE_BUTTON} ${INACTIVE}`} aria-label="Página siguiente">
            <LuChevronRight className="size-4" />
          </Link>
        )}
      </div>
    </nav>
  );
}

function getPageNumbers(currentPage: number, totalPages: number): (number | string)[] {
  const maxVisible = 5;
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= 3) {
    return [1, 2, 3, 4, "...", totalPages];
  }
  if (currentPage >= totalPages - 2) {
    return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}
