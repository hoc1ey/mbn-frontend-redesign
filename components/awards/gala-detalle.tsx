import Link from "next/link";
import { LuExternalLink } from "react-icons/lu";

import {
  AwardsGallery,
  buildDetailItemsFromGala,
} from "@/components/awards/awards-gallery";
import { GalaHeader } from "@/components/awards/gala-header";
import { SITE_URL } from "@/consts/site/const-site";
import { JsonLd } from "@/components/seo/json-ld";
import type { AwardGala } from "@/interfaces/awards/interface-award-gala";

interface GalaDetalleProps {
  gala: AwardGala;
  identificador: string;
}

export function GalaDetalle({ gala, identificador }: GalaDetalleProps) {
  const canonicalPath = `/awards/${encodeURIComponent(identificador)}`;

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: gala.alt,
    startDate: String(gala.anio),
    image: gala.fotos,
    url: `${SITE_URL}${canonicalPath}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "MBN Awards", item: `${SITE_URL}/awards` },
      { "@type": "ListItem", position: 3, name: gala.alt, item: `${SITE_URL}${canonicalPath}` },
    ],
  };

  return (
    <>
      <GalaHeader
        anio={gala.anio}
        titulo={gala.alt}
        foto={gala.fotos[0] ?? ""}
      />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-20 md:px-10">
        <section className="mt-14">
          <h2 className="text-sm font-bold uppercase tracking-widest text-[#f51e45] font-lato">
            Galería
          </h2>

          <AwardsGallery
            items={buildDetailItemsFromGala(gala)}
            className="mt-6"
          />
        </section>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 border-t border-offwhite/10 pt-10 sm:flex-row">
          <Link
            href="/awards"
            className="eyebrow inline-flex items-center gap-2 rounded-sm border border-offwhite/15 px-8 py-3.5 text-xs text-offwhite transition-colors hover:border-gold hover:text-white font-lato"
          >
            Volver a MBN Awards
          </Link>
          {gala.link_album ? (
            <a
              href={gala.link_album}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow inline-flex items-center gap-2 rounded-sm bg-[#f51e45] px-8 py-3.5 text-xs text-white shadow-md transition-all hover:gap-3 hover:bg-crimson font-lato"
            >
              Galería Completa
              <LuExternalLink className="size-4" />
            </a>
          ) : null}
        </div>
      </main>

      <JsonLd data={eventJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </>
  );
}
