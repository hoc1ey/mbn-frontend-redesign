import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav alwaysSolid />
      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-12 md:pt-36 text-center">
        <PageHeading className="display-xl text-3xl font-lato md:text-5xl">
          Página no encontrada
        </PageHeading>
        <p className="mt-3 text-sm text-offwhite/60">
          El contenido solicitado no existe o cambió de dirección.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="eyebrow inline-flex items-center gap-2 rounded-sm bg-wine px-5 py-2.5 text-xs text-white transition-colors hover:bg-crimson"
          >
            <LuArrowLeft className="size-3.5" /> Volver al inicio
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
