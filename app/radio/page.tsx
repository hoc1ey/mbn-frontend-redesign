import type { Metadata } from "next";

import { actionGetRadio } from "@/actions/radio/action-get-radio";
import { PageHeading } from "@/components/common/page-heading";
import { RadioCardSecundaria } from "@/components/media/radio-card-secundaria";
import { RadioLiveCard } from "@/components/media/radio-live-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";

const TITLE = "MBN Radio 90.1 — Señal en Vivo | MBN Ecuador";
const DESCRIPTION =
  "Escucha MBN Radio en vivo: señal online 90.1 FM con los mejores éxitos de música nacional ecuatoriana, estrenos mundiales y entrevistas en cabina. Radio en vivo 24/7.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "radio en vivo Ecuador",
    "música nacional",
    "MBN Radio 90.1",
    "señal online radio",
    "radio ecuatoriana online",
  ],
  alternates: { canonical: "/radio" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/radio",
  },
  twitter: { card: "summary_large_image" },
};

export default async function RadioPage() {
  const radio = await actionGetRadio();
  const emisoras = radio?.emisoras ?? [];
  const mainStation = emisoras[0] ?? null;
  const secondaryStations = [
    ...emisoras.slice(1),
    ...(radio?.mundoHits ? [radio.mundoHits] : []),
  ];

  const radioJsonLd = {
    "@context": "https://schema.org",
    "@type": "RadioBroadcastService",
    name: mainStation?.name ?? "MBN Radio",
    url: `${SITE_URL}/radio`,
    broadcastFrequency: "90.1 FM",
    provider: { "@type": "Organization", name: "MBN Ecuador", url: SITE_URL },
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav alwaysSolid />
      <JsonLd data={radioJsonLd} />

      <main className="mx-auto w-full max-w-[1300px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
        <div className="flex flex-col items-center justify-center border-b border-offwhite/10 pb-8 text-center">
          <span className="font-lato text-sm font-bold uppercase tracking-widest text-[#f51e45]">
            Nuestras Estaciones
          </span>
          <PageHeading className="display-xl font-lato mt-2 text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl">
            MBN Radio
          </PageHeading>
        </div>

        {mainStation ? (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <RadioLiveCard station={mainStation} />
            </div>

            {secondaryStations.length > 0 ? (
              <div className="flex flex-col justify-center gap-6">
                {secondaryStations.map((station) => (
                  <RadioCardSecundaria key={station.id} station={station} />
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-20 text-center font-lato text-sm font-semibold uppercase tracking-widest text-offwhite/50">
            No hay emisoras disponibles en este momento.
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
