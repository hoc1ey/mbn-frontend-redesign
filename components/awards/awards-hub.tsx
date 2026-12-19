import { LuExternalLink } from "react-icons/lu";

import { actionGetAnios } from "@/actions/awards/action-get-anios";
import { actionGetDetalle } from "@/actions/awards/action-get-detalle";
import { actionGetGaleriaTodos } from "@/actions/awards/action-get-galeria-todos";
import {
  AwardsGallery,
  buildCollageItemsFromGaleria,
  buildYearItemsFromGala,
} from "@/components/awards/awards-gallery";
import { FiltroAnios } from "@/components/awards/filtro-anios";
import { PageHeading } from "@/components/common/page-heading";
import { AWARDS_EXTERNAL_GALLERY_URL } from "@/consts/awards/const-awards";
import { SITE_URL } from "@/consts/site/const-site";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";

interface AwardsHubProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function AwardsHub({ searchParams }: AwardsHubProps) {
  const params = await searchParams;
  const rawAnio = Array.isArray(params.anio) ? params.anio[0] : params.anio;
  const currentAnio = rawAnio ?? "all";

  const [aniosApi, gala, galeriaTodos] = await Promise.all([
    actionGetAnios(),
    currentAnio !== "all" ? actionGetDetalle(currentAnio) : Promise.resolve(null),
    currentAnio === "all"
      ? actionGetGaleriaTodos()
      : Promise.resolve(null),
  ]);

  const years = Array.from(
    new Set((aniosApi ?? []).map((item) => String(item.anio))),
  ).sort((a, b) => Number(b) - Number(a));

  const galleryItems =
    currentAnio === "all"
      ? galeriaTodos && galeriaTodos.galeria.length > 0
        ? buildCollageItemsFromGaleria(galeriaTodos)
        : []
      : gala
        ? buildYearItemsFromGala(gala)
        : [];

  const galleryUrl = gala?.link_album ?? AWARDS_EXTERNAL_GALLERY_URL;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "MBN Awards", item: `${SITE_URL}/awards` },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite selection:bg-[#f51e45] selection:text-white">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
        <div className="items-center flex flex-col justify-center border-b border-offwhite/10 pb-8 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#f51e45] font-lato">
            Galardón Oficial
          </span>
          <PageHeading
            className="display-xl mt-2 text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            Mis Bandas Nacionales Awards
          </PageHeading>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-offwhite/70 md:text-base font-lato">
            Revive los mejores momentos de las premiaciones de MBN.
          </p>
        </div>

        <FiltroAnios basePath="/awards" years={years} currentAnio={currentAnio} />

        {galleryItems.length > 0 ? (
          <>
            <AwardsGallery items={galleryItems} />

            {currentAnio !== "all" && (
              <div className="mt-14 flex justify-center border-t border-offwhite/10 pt-10">
                <a
                  href={galleryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eyebrow flex items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-10 py-3.5 text-xs text-white shadow-md transition-all hover:gap-3 hover:bg-crimson font-lato"
                >
                  Ver más fotos de {currentAnio}
                  <LuExternalLink className="size-4" />
                </a>
              </div>
            )}
          </>
        ) : (
          <div className="mt-24 text-center text-sm font-semibold uppercase tracking-widest text-offwhite/50 font-lato">
            No hay imágenes destacadas para este año.
          </div>
        )}
      </main>

      <SiteFooter />
      <JsonLd data={breadcrumbJsonLd} />
    </div>
  );
}
