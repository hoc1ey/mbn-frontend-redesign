import Link from "next/link";
import type { Metadata } from "next";

import { actionGetEventoEspecial } from "@/actions/inicio/action-get-evento-especial";
import { PageHeading } from "@/components/common/page-heading";
import { EventoEspecialCollage } from "@/components/events/evento-especial-collage";
import { EventoEspecialHero } from "@/components/events/evento-especial-hero";
import { EventoEspecialMainImage } from "@/components/events/evento-especial-main-image";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";
import { parseEventDateToIso } from "@/helpers/events/helper-fecha-evento";
import { stripHtml } from "@/helpers/lanzamientos/helper-artista-texto";
import type { SpecialEventItem } from "@/interfaces/events/interface-event";

export async function generateMetadata(): Promise<Metadata> {
  const evento = await actionGetEventoEspecial();

  if (!evento) {
    return {
      title: "Evento Especial | MBN Ecuador",
      description: "Conoce los eventos especiales de MBN Ecuador.",
      alternates: { canonical: "/evento-especial" },
    };
  }

  const description =
    evento.seo_descripcion ||
    stripHtml(evento.texto).slice(0, 160) ||
    "Conoce los eventos especiales de MBN Ecuador.";

  return {
    title: `${evento.titulo} | MBN Ecuador`,
    description,
    keywords: [
      evento.titulo,
      "evento especial MBN",
      "eventos musicales Ecuador",
      "Mis Bandas Nacionales",
    ],
    alternates: { canonical: "/evento-especial" },
    openGraph: {
      title: `${evento.titulo} | MBN Ecuador`,
      description,
      type: "website",
      locale: "es_EC",
      url: "/evento-especial",
      images: evento.foto_principal ? [evento.foto_principal] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      images: evento.foto_principal ? [evento.foto_principal] : undefined,
    },
  };
}

export default async function EventoEspecialPage() {
  const evento = await actionGetEventoEspecial();

  if (!evento) {
    return (
      <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite selection:bg-[#f51e45] selection:text-white">
        <SiteNav alwaysSolid />

        <main className="mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center px-5 pb-20 pt-12 md:pt-32 text-center md:px-10">
          <span className="eyebrow text-[10px] font-bold uppercase tracking-widest text-gold">
            Evento Especial
          </span>
          <PageHeading className="display-xl mt-3 text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl">
            Próximamente
          </PageHeading>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-offwhite/70 md:text-base font-lato">
            Actualmente no existe ningún evento especial activo. Vuelve pronto para
            conocer nuestras próximas experiencias.
          </p>
          <Link
            href="/"
            className="eyebrow mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-[#f51e45] px-8 py-3.5 text-xs text-white shadow-md transition-all hover:bg-crimson font-lato"
          >
            Volver al inicio
          </Link>
        </main>

        <SiteFooter />
      </div>
    );
  }

  const event: SpecialEventItem = {
    tag: "Evento Especial",
    title: evento.titulo,
    date: evento.fecha,
    location: evento.lugar,
    description: stripHtml(evento.texto),
    mainPhoto: evento.foto_principal,
    collagePhotos: evento.collage_fotos,
    externalUrl: evento.url_externa,
  };

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: evento.titulo,
    description: event.description,
    startDate: parseEventDateToIso(evento.fecha),
    location: { "@type": "Place", name: evento.lugar },
    image: [event.mainPhoto, ...event.collagePhotos].filter(Boolean),
    url: `${SITE_URL}/evento-especial`,
  };

  const ctaClasses =
    "eyebrow flex items-center justify-center gap-2.5 rounded-sm bg-[#f51e45] px-12 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(245,30,69,0.4)] transition-all duration-300 hover:scale-105 hover:bg-crimson hover:shadow-[0_0_30px_rgba(245,30,69,0.6)]";

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite selection:bg-[#f51e45] selection:text-white">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1200px] px-5 pb-20 pt-8 md:px-10 md:pt-12">
        <EventoEspecialHero event={event} />
        <EventoEspecialMainImage event={event} />

        {event.description ? (
          <section className="mx-auto mt-10 max-w-3xl text-center font-lato">
            <p className="text-sm leading-relaxed text-offwhite/70 md:text-lg">
              {event.description}
            </p>
          </section>
        ) : null}

        <EventoEspecialCollage event={event} />

        <section className="mt-16 flex justify-center">
          {evento.url_externa ? (
            <a
              href={evento.url_externa}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaClasses}
            >
              Participa Ahora
            </a>
          ) : (
            <Link href="/#contacto" className={ctaClasses}>
              Participa Ahora
            </Link>
          )}
        </section>
      </main>

      <SiteFooter />
      <JsonLd data={eventJsonLd} />
    </div>
  );
}
