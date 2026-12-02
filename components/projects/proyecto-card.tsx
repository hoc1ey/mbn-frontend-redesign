import Image from "next/image";
import { LuCalendar, LuMapPin } from "react-icons/lu";

import type { ProjectItem } from "@/interfaces/projects/interface-project";

interface ProyectoCardProps {
  project: ProjectItem;
}

export function ProyectoCard({ project }: ProyectoCardProps) {
  return (
    <article className="card-dark group flex h-full cursor-default flex-col overflow-hidden rounded-md transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <Image
          src={project.image}
          alt={`${project.title} — ${project.location}`}
          width={768}
          height={512}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        <span className="eyebrow absolute left-3 top-3 bg-gold px-2.5 py-1 text-[10px] font-bold text-obsidian shadow-sm">
          {project.category}
        </span>

        <span className="display-xl font-lato absolute bottom-3 left-3 flex items-center gap-1.5 text-base text-offwhite drop-shadow-md">
          <LuCalendar className="size-3.5 text-gold" />
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between bg-[#f51e45] p-5 text-white">
        <div>
          <h2 className="display-xl font-lato text-xl leading-tight text-white md:text-2xl">
            {project.title}
          </h2>
          <p className="font-lato mt-2 flex items-center gap-1.5 text-xs font-semibold text-white/85">
            <LuMapPin className="size-3.5 shrink-0 text-gold" />
            {project.location}
          </p>
        </div>

        <div className="mt-4 border-t border-white/20 pt-3">
          <p className="font-lato text-xs font-medium leading-relaxed text-white/90">
            {project.description}
          </p>
        </div>
      </div>
    </article>
  );
}
