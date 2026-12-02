import type { Metadata } from "next";

import { actionGetBanners } from "@/actions/inicio/action-get-banners";
import { actionGetBookingPopular } from "@/actions/inicio/action-get-booking-popular";
import { actionGetCartelera } from "@/actions/inicio/action-get-cartelera";
import { actionGetEventoEspecialCard } from "@/actions/inicio/action-get-evento-especial-card";
import { actionGetLogosMarca } from "@/actions/inicio/action-get-logos-marca";
import { actionGetMediosMbn } from "@/actions/inicio/action-get-medios-mbn";
import { actionGetMenuEvento } from "@/actions/inicio/action-get-menu-evento";
import { actionGetPatrocinadores } from "@/actions/inicio/action-get-patrocinadores";
import { actionGetUltimasNoticias } from "@/actions/inicio/action-get-ultimas-noticias";
import { actionGetUltimosLanzamientos } from "@/actions/inicio/action-get-ultimos-lanzamientos";
import { BannersSlider } from "@/components/home/banners-slider";
import { BrandLogosRow } from "@/components/home/brand-logos-row";
import { EventsColumn } from "@/components/home/events-column";
import { Hero } from "@/components/home/hero";
import { NewsGrid } from "@/components/home/news-grid";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/consts/site/const-site";

const HOME_TITLE = "MBN Ecuador — Mis Bandas Nacionales | Radio, Booking y Música";
const HOME_DESCRIPTION =
  "Música ecuatoriana: catálogo de artistas nacionales e internacionales, lanzamientos, booking, eventos y noticias.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: "website",
    locale: "es_EC",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MBN Ecuador",
  url: SITE_URL,
};

export default async function Home() {
  const [
    lanzamientos,
    bookingPopular,
    medios,
    banners,
    noticias,
    cartelera,
    logos,
    patrocinadores,
    menuEvento,
  ] = await Promise.all([
    actionGetUltimosLanzamientos(),
    actionGetBookingPopular(),
    actionGetMediosMbn(),
    actionGetBanners(),
    actionGetUltimasNoticias(),
    actionGetCartelera(),
    actionGetLogosMarca(),
    actionGetPatrocinadores(),
    actionGetMenuEvento(),
  ]);

  const eventoEspecial = menuEvento?.activo
    ? await actionGetEventoEspecialCard()
    : null;

  return (
    <div className="min-h-screen bg-obsidian font-sans antialiased">
      <SiteNav />
      <main>
        <h1 className="sr-only">MBN Ecuador — Mis Bandas Nacionales</h1>
        <Hero
          lanzamientos={lanzamientos ?? []}
          bookingPopular={bookingPopular ?? []}
          medios={medios}
          eventoEspecial={eventoEspecial}
        />
        <BannersSlider banners={banners ?? []} />
        <NewsGrid noticias={noticias ?? []} />
        <EventsColumn cartelera={cartelera ?? []} />
        <BrandLogosRow
          logos={logos ?? []}
          patrocinadores={patrocinadores ?? []}
        />
      </main>
      <SiteFooter />
      <JsonLd data={websiteJsonLd} />
    </div>
  );
}
