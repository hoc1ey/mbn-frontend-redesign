import type { Metadata } from "next";

import { actionGetQuienesSomos } from "@/actions/quienes-somos/action-get-quienes-somos";
import { QuienesSomos } from "@/components/about/quienes-somos";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";
import type { QuienesSomosData } from "@/interfaces/quienes-somos/interface-quienes-somos";

const TITLE = "Quiénes Somos — Mis Bandas Nacionales | MBN Ecuador";
const DESCRIPTION =
  "Mis Bandas Nacionales Ecuador es una organización cultural sin fines de lucro que desde 2002 promueve y difunde la música ecuatoriana: radio, eventos, talleres y plataforma musical nacional.";

export async function generateMetadata(): Promise<Metadata> {
  const data = await actionGetQuienesSomos();

  if (!data) {
    return {
      title: { absolute: TITLE },
      description: DESCRIPTION,
      alternates: { canonical: "/quienes-somos" },
    };
  }

  const title = `${data.titulo} — Mis Bandas Nacionales | MBN Ecuador`;
  const description = data.seo_descripcion || DESCRIPTION;

  return {
    title: { absolute: title },
    description,
    keywords: [
      "Mis Bandas Nacionales",
      "radio Ecuador",
      "plataforma musical",
      "organización cultural Ecuador",
      "música ecuatoriana",
    ],
    alternates: { canonical: "/quienes-somos" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "es_EC",
      url: "/quienes-somos",
      images: data.foto ? [data.foto] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      images: data.foto ? [data.foto] : undefined,
    },
  };
}

const FALLBACK_DATA: QuienesSomosData = {
  success: false,
  titulo: "Quiénes Somos",
  seo_descripcion: "",
  foto: null,
  contenido: "",
  fecha_actualizacion: null,
};

export default async function QuienesSomosPage() {
  const data = await actionGetQuienesSomos();
  const pageData = data ?? FALLBACK_DATA;

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `${pageData.titulo} — MBN Ecuador`,
    url: `${SITE_URL}/quienes-somos`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Quiénes Somos",
        item: `${SITE_URL}/quienes-somos`,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite selection:bg-[#f51e45] selection:text-white">
      <SiteNav alwaysSolid />
      <JsonLd data={aboutJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-20 pt-28 md:px-10 md:pt-12">
        <QuienesSomos data={pageData} />
      </main>

      <SiteFooter />
    </div>
  );
}
