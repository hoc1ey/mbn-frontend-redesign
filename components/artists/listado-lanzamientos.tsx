import { ArtistaCard } from "@/components/artists/artista-card";
import { CtaRegistro } from "@/components/artists/cta-registro";
import { FiltroAnios } from "@/components/artists/filtro-anios";
import { FiltroOrden } from "@/components/artists/filtro-orden";
import { PaginacionCatalogo } from "@/components/artists/paginacion-catalogo";
import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { actionGetAnios, actionGetListado } from "@/actions/lanzamientos/action-get-listado";
import { DEFAULT_RELEASE_SORT } from "@/consts/lanzamientos/const-orden";
import type { ReleaseListType } from "@/interfaces/lanzamientos/interface-lanzamiento";
import { SITE_URL } from "@/consts/site/const-site";

interface ListadoLanzamientosProps {
  tipo: Exclude<ReleaseListType, "todos">;
  title: string;
  emptyMessage: string;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ListadoLanzamientos({
  tipo,
  title,
  emptyMessage,
  searchParams,
}: ListadoLanzamientosProps) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const rawAnio = Array.isArray(params.anio) ? params.anio[0] : params.anio;
  const rawOrden = Array.isArray(params.orden) ? params.orden[0] : params.orden;

  const page = Number.isInteger(Number(rawPage)) && Number(rawPage) > 0 ? Number(rawPage) : 1;
  const anio = rawAnio ?? "all";
  const orden = rawOrden ?? DEFAULT_RELEASE_SORT;

  const basePath = tipo === "nacional" ? "/artistas-nacionales" : "/artistas-internacionales";

  const [listado, anios] = await Promise.all([
    actionGetListado({ tipo, page, anio: anio !== "all" ? Number(anio) : null, orden }),
    actionGetAnios(tipo),
  ]);

  const artists = listado?.lanzamientos ?? [];
  const pagination = listado?.pagination;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: artists.map((artist, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "MusicGroup",
        name: artist.nombre,
        url: `${SITE_URL}${basePath}/${artist.slug}`,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-obsidian text-offwhite">
      <SiteNav />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-8 md:px-10 md:pt-12">
        <div className="flex flex-col gap-6 border-b border-offwhite/10 pb-6 md:flex-row md:items-end md:justify-between">
          <PageHeading
            className="mt-2 font-lato text-4xl font-bold uppercase tracking-wider text-offwhite md:text-6xl"
            style={{ WebkitTextStroke: "0.8px currentColor" }}
          >
            {title}
          </PageHeading>

          <div className="flex flex-wrap items-center gap-3">
            <FiltroAnios
              basePath={basePath}
              years={anios ?? []}
              currentAnio={anio}
              currentOrden={orden}
            />
            <FiltroOrden basePath={basePath} currentAnio={anio} currentOrden={orden} />
          </div>
        </div>

        {artists.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 font-lato sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((artist) => (
              <ArtistaCard key={artist.slug} artist={artist} />
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center text-sm font-semibold uppercase tracking-widest text-offwhite/50 font-lato">
            {emptyMessage}
          </div>
        )}

        {pagination && pagination.total_pages > 1 && (
          <PaginacionCatalogo
            currentPage={pagination.actual_page}
            totalPages={pagination.total_pages}
            basePath={basePath}
            currentAnio={anio}
            currentOrden={orden}
          />
        )}

        {tipo === "nacional" && <CtaRegistro />}
      </main>

      <SiteFooter />
      <JsonLd data={itemListJsonLd} />
    </div>
  );
}
