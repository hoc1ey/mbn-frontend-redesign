import type { Metadata } from "next";

import { RegistroMedioForm } from "@/components/media/registro-medio-form";
import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { BRAND_LOGO } from "@/mocks/brand/const-brand-logo";
import { SITE_URL } from "@/consts/site/const-site";

const TITLE = "Registro de Medios — Únete a la red MBN | MBN Ecuador";
const DESCRIPTION =
  "Registra tu radio, canal de TV o medio web en MBN Ecuador. Comparte tu información y forma parte de nuestra red de medios para difundir contenido musical y cultural.";

const ogImageUrl = `${SITE_URL}${BRAND_LOGO.src}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "registro de medios ecuador",
    "registro radios",
    "medios de comunicación MBN",
    "radio TV web Ecuador",
    "MBN Ecuador",
  ],
  alternates: { canonical: "/medios/registro" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/medios/registro",
    images: [{ url: ogImageUrl, alt: "MBN Ecuador — Registro de medios" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImageUrl],
  },
  robots: { index: true, follow: true },
};

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Registro de medios",
  description: DESCRIPTION,
  url: `${SITE_URL}/medios/registro`,
  breadcrumb: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Registro de Medios",
        item: `${SITE_URL}/medios/registro`,
      },
    ],
  },
};

export default function MediosRegistroPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#fafafa] text-slate-ink">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1000px] px-5 pb-20 pt-8 md:px-10 md:pt-15">
        <div className="text-center font-lato">
          <PageHeading
            className="text-4xl tracking-tight text-slate-ink sm:text-5xl md:text-6xl font-lato font-semibold"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            Registro de <span className="text-[#f51e45]">medios</span>
          </PageHeading>
          <p className="mt-3 text-sm text-slate-ink/65 md:text-base">
            Forma parte de la red de medios MBN y comparte tu contenido con nuestra audiencia
          </p>
        </div>

        <RegistroMedioForm />
      </main>

      <SiteFooter />
      <JsonLd data={webPageJsonLd} />
    </div>
  );
}
