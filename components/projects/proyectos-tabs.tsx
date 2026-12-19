"use client";

import { useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { PageHeading } from "@/components/common/page-heading";
import { ProyectoCard } from "@/components/projects/proyecto-card";
import type { ProjectItem } from "@/interfaces/projects/interface-project";

const ITEMS_PER_PAGE = 6;

const TAB_BASE =
  "eyebrow font-lato cursor-pointer rounded-full px-5 py-2 text-xs font-bold transition-all";
const TAB_ACTIVE = "bg-[#f51e45] text-white shadow-md";
const TAB_INACTIVE = "text-offwhite/70 hover:text-white";

type ProyectosTab = "cultural" | "social";

const PAGER_BASE =
  "flex h-9 w-9 items-center justify-center rounded-md border text-sm font-semibold transition-colors font-lato";
const PAGER_ACTIVE = "bg-[#f51e45] text-white border-[#f51e45]";
const PAGER_INACTIVE =
  "border-offwhite/20 bg-transparent text-offwhite hover:bg-offwhite/10";
const PAGER_DISABLED =
  "border-offwhite/10 text-offwhite/30 cursor-not-allowed";

interface ProyectosTabsProps {
  culturalProjects: ProjectItem[];
  socialProjects: ProjectItem[];
}

export function ProyectosTabs({
  culturalProjects,
  socialProjects,
}: ProyectosTabsProps) {
  const [activeTab, setActiveTab] = useState<ProyectosTab>("cultural");
  const [currentPage, setCurrentPage] = useState(1);

  const handleTabChange = (tab: ProyectosTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const projectList = activeTab === "cultural" ? culturalProjects : socialProjects;
  const totalPages = Math.max(1, Math.ceil(projectList.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProjects = projectList.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-offwhite/10 pb-6 md:flex-row md:items-end md:justify-between">
        <PageHeading className="display-xl font-lato mt-2 text-4xl uppercase tracking-wider text-offwhite md:text-6xl">
          Proyectos
        </PageHeading>

        <div className="flex items-center gap-2 rounded-full border border-offwhite/15 bg-surface-dark/80 p-1.5 backdrop-blur-md">
          <button
            type="button"
            onClick={() => handleTabChange("cultural")}
            className={`${TAB_BASE} ${activeTab === "cultural" ? TAB_ACTIVE : TAB_INACTIVE}`}
          >
            Proyectos Culturales
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("social")}
            className={`${TAB_BASE} ${activeTab === "social" ? TAB_ACTIVE : TAB_INACTIVE}`}
          >
            Proyectos Sociales
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {currentProjects.map((project) => (
          <ProyectoCard key={project.id} project={project} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Paginación de proyectos"
          className="mt-14 flex items-center justify-center gap-2"
        >
          {currentPage === 1 ? (
            <span className={`${PAGER_BASE} ${PAGER_DISABLED}`} aria-disabled="true">
              <LuChevronLeft className="size-4" />
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentPage(currentPage - 1)}
              className={`${PAGER_BASE} ${PAGER_INACTIVE}`}
              aria-label="Página anterior"
            >
              <LuChevronLeft className="size-4" />
            </button>
          )}

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              aria-current={currentPage === page ? "page" : undefined}
              className={`${PAGER_BASE} ${currentPage === page ? PAGER_ACTIVE : PAGER_INACTIVE}`}
            >
              {page}
            </button>
          ))}

          {currentPage === totalPages ? (
            <span className={`${PAGER_BASE} ${PAGER_DISABLED}`} aria-disabled="true">
              <LuChevronRight className="size-4" />
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentPage(currentPage + 1)}
              className={`${PAGER_BASE} ${PAGER_INACTIVE}`}
              aria-label="Página siguiente"
            >
              <LuChevronRight className="size-4" />
            </button>
          )}
        </nav>
      )}
    </>
  );
}
