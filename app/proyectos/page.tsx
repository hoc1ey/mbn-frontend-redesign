import type { Metadata } from "next";

import { actionGetListado } from "@/actions/proyectos/action-get-listado";
import { ProyectosTabs } from "@/components/projects/proyectos-tabs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";

const TITLE = "Proyectos MBN — Cultura y Responsabilidad Social | MBN Ecuador";
const DESCRIPTION =
  "Proyectos culturales y sociales de MBN Ecuador: convenciones de medios, redes de promotores musicales, semilleros sonoros y recitales solidarios en Ecuador.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "proyectos culturales Ecuador",
    "responsabilidad social Ecuador",
    "MBN Ecuador",
    "música ecuatoriana",
    "eventos culturales Quito",
  ],
  alternates: { canonical: "/proyectos" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/proyectos",
  },
  twitter: { card: "summary_large_image" },
};

export default async function ProyectosPage() {
  const [culturalListado, socialListado] = await Promise.all([
    actionGetListado({ categoria: "cultural", limit: 50 }),
    actionGetListado({ categoria: "social", limit: 50 }),
  ]);

  const culturalProjects = culturalListado?.proyectos ?? [];
  const socialProjects = socialListado?.proyectos ?? [];
  const allProjects = [...culturalProjects, ...socialProjects];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Proyectos MBN",
    url: `${SITE_URL}/proyectos`,
    hasPart: {
      "@type": "ItemList",
      itemListElement: allProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Project",
          name: project.title,
          description: project.description,
          locationCreated: project.location,
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Proyectos",
        item: `${SITE_URL}/proyectos`,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite selection:bg-[#f51e45] selection:text-white">
      <SiteNav alwaysSolid />
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-20 pt-28 md:px-10 md:pt-12">
        <ProyectosTabs
          culturalProjects={culturalProjects}
          socialProjects={socialProjects}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
