import Link from "next/link";

import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function NoticiaNotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-offwhite text-slate-ink">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[900px] px-5 pb-20 pt-12 md:pt-36 text-center">
        <PageHeading className="display-xl font-lato text-3xl font-bold uppercase tracking-wider text-slate-ink md:text-5xl">
          Nota no encontrada
        </PageHeading>
        <p className="mt-3 font-lato text-sm text-slate-ink/60">
          El artículo que buscas no existe o ha sido movido.
        </p>
        <div className="mt-6">
          <Link
            href="/news"
            className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-5 py-2.5 text-xs text-white transition-colors hover:bg-crimson font-lato"
          >
            Volver a MBN News
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
