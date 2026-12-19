import Link from "next/link";

import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function BookingNotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-12 md:pt-36 text-center">
        <PageHeading className="display-xl font-lato text-3xl font-bold uppercase tracking-wider md:text-5xl">
          Artista no encontrado
        </PageHeading>
        <p className="mt-3 font-lato text-sm text-offwhite/60">
          No se halló ficha de booking para este artista.
        </p>
        <div className="mt-6">
          <Link
            href="/booking"
            className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-5 py-2.5 font-lato text-xs text-white transition-colors hover:bg-crimson"
          >
            Volver al catálogo
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
