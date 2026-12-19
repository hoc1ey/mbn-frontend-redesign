import type { Metadata } from "next";

import { actionGetServicios } from "@/actions/servicios/action-get-servicios";
import { PageHeading } from "@/components/common/page-heading";
import { ListadoServicios } from "@/components/services/listado-servicios";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";

const TITLE = "Servicios MBN — Booking, Pauta Radial y Producción | MBN Ecuador";
const DESCRIPTION =
  "Servicios de MBN Ecuador: booking y representación artística, producción de eventos en vivo, pauta radial, grabación y masterización, y estrategia digital musical.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "booking artistas",
    "pauta radial Ecuador",
    "producción de eventos",
    "grabación y masterización",
    "estrategia digital musical",
  ],
  alternates: { canonical: "/servicios" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/servicios",
  },
  twitter: { card: "summary_large_image" },
};

export default async function ServiciosPage() {
  const services = await actionGetServicios();

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        provider: { "@type": "Organization", name: "MBN Ecuador", url: SITE_URL },
        url: `${SITE_URL}/servicios`,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-offwhite text-slate-ink">
      <SiteNav alwaysSolid />
      <JsonLd data={itemListJsonLd} />

      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
        <div className="border-b border-slate-ink/15 pb-8">
          <PageHeading
            className="display-xl mt-2 text-center text-4xl font-bold uppercase tracking-wider text-slate-ink md:text-6xl font-lato"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            Servicios MBN
          </PageHeading>
        </div>

        <ListadoServicios services={services} />
      </main>

      <SiteFooter />
    </div>
  );
}
