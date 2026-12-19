import Link from "next/link";

import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function GalaNotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[900px] px-5 pb-20 pt-12 md:pt-36 text-center">
        <PageHeading className="display-xl text-3xl font-bold uppercase tracking-wider text-offwhite md:text-5xl">
          Gala no encontrada
        </PageHeading>
        <p className="mt-3 font-lato text-sm text-offwhite/60">
          La edición de MBN Awards que buscas no existe o no está activa.
        </p>
        <div className="mt-6">
          <Link
            href="/awards"
            className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-5 py-2.5 text-xs text-white transition-colors hover:bg-crimson font-lato"
          >
            Volver a MBN Awards
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
