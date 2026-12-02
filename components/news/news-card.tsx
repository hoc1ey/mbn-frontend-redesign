import Image from "next/image";
import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";

import { formatFechaNoticia } from "@/helpers/news/helper-fecha-noticia";

interface NewsCardProps {
  slug: string;
  image: string;
  title: string;
  date: string;
  excerpt: string;
}

export function NewsCard({ slug, image, title, date, excerpt }: NewsCardProps) {
  return (
    <article className="card-light group flex flex-col overflow-hidden font-lato">
      <Link href={`/news/${slug}`} className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3">
          <time className="text-xs font-medium text-slate-ink/55" dateTime={date}>
            {formatFechaNoticia(date)}
          </time>
        </div>
        <h3 className="mt-3 text-xl font-bold leading-tight text-slate-ink transition-colors group-hover:text-[#f51e45]">
          <Link href={`/news/${slug}`}>{title}</Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-ink/65">{excerpt}</p>
        <Link
          href={`/news/${slug}`}
          className="eyebrow mt-5 flex w-fit items-center gap-1.5 text-slate-ink transition-colors hover:text-[#f51e45]"
        >
          Leer Más
          <LuArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
