import type { Metadata } from "next";

import { PageHeading } from "@/components/common/page-heading";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { RegistroForm } from "@/components/registration/registro-form";
import { BRAND_LOGO } from "@/mocks/brand/const-brand-logo";
import { SITE_URL } from "@/consts/site/const-site";

const TITLE = "Registro de Artistas — Postula tu canción | MBN Ecuador";
const DESCRIPTION =
  "Registra tu banda o proyecto musical en MBN Ecuador y postula tu nuevo sencillo al catálogo de artistas nacionales e internacionales. Completa el formulario y forma parte de nuestra vitrina.";

const ogImageUrl = `${SITE_URL}${BRAND_LOGO.src}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "registro artistas ecuador",
    "postular canción",
    "catálogo MBN",
    "inscripción de artistas",
    "MBN Ecuador",
  ],
  alternates: { canonical: "/artistas/registro" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/artistas/registro",
    images: [{ url: ogImageUrl, alt: "MBN Ecuador — Registro de artistas" }],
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
  name: "Registro de artistas",
  description: DESCRIPTION,
  url: `${SITE_URL}/artistas/registro`,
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
        name: "Registro de Artistas",
        item: `${SITE_URL}/artistas/registro`,
      },
    ],
  },
};

export default function ArtistasRegistroPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[#fafafa] text-slate-ink">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1000px] px-5 pb-20 pt-8 md:px-10 md:pt-15">
        <div className="text-center">
          <PageHeading
            className="text-4xl tracking-tight text-slate-ink sm:text-5xl md:text-6xl font-lato font-semibold"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            Registro de <span className="text-[#f51e45]">artistas</span>
          </PageHeading>
          <p className="mt-3 text-sm text-slate-ink/65 md:text-base">
            Forma parte del equipo MBN e impulsa tu imagen
          </p>
        </div>

        <RegistroForm />
      </main>

      <SiteFooter />
      <JsonLd data={webPageJsonLd} />
    </div>
  );
}
