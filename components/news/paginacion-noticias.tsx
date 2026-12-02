import Link from "next/link";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { buildNewsUrl } from "@/helpers/news/helper-news-url";

interface PaginacionNoticiasProps {
  currentPage: number;
  totalPages: number;
}

const BASE_BUTTON =
  "flex h-9 w-9 items-center justify-center rounded-md border text-sm font-semibold transition-colors font-lato";
const ACTIVE = "bg-[#f51e45] text-white border-[#f51e45]";
const INACTIVE = "border-slate-ink/20 bg-white text-slate-ink hover:bg-slate-ink/5";
const DISABLED = "border-slate-ink/10 text-slate-ink/30 cursor-not-allowed";

export function PaginacionNoticias({
  currentPage,
  totalPages,
}: PaginacionNoticiasProps) {
  const href = (page: number) => buildNewsUrl({ page }, { page });

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav
      aria-label="Paginación de noticias"
      className="mt-14 flex flex-col items-center justify-center gap-6 text-slate-ink font-lato sm:flex-row"
    >
      <div className="flex items-center gap-2">
        {currentPage === 1 ? (
          <span className={`${BASE_BUTTON} ${DISABLED}`} aria-disabled="true">
            <LuChevronLeft className="size-4" />
          </span>
        ) : (
          <Link
            href={href(currentPage - 1)}
            scroll
            className={`${BASE_BUTTON} ${INACTIVE}`}
            aria-label="Página anterior"
          >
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
            <span key={`ellipsis-${index}`} className="px-1 text-sm tracking-widest text-slate-ink/50">
              …
            </span>
          ),
        )}

        {currentPage === totalPages ? (
          <span className={`${BASE_BUTTON} ${DISABLED}`} aria-disabled="true">
            <LuChevronRight className="size-4" />
          </span>
        ) : (
          <Link
            href={href(currentPage + 1)}
            scroll
            className={`${BASE_BUTTON} ${INACTIVE}`}
            aria-label="Página siguiente"
          >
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
