import { NewsCard } from "@/components/news/news-card";
import { PaginacionNoticias } from "@/components/news/paginacion-noticias";
import { PageHeading } from "@/components/common/page-heading";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { JsonLd } from "@/components/seo/json-ld";
import { actionGetListado } from "@/actions/news/action-get-listado";
import { NEWS_ITEMS_PER_PAGE } from "@/consts/news/const-limits";
import { SITE_URL } from "@/consts/site/const-site";

interface ListadoNoticiasProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function ListadoNoticias({ searchParams }: ListadoNoticiasProps) {
  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;

  const page =
    Number.isInteger(Number(rawPage)) && Number(rawPage) > 0 ? Number(rawPage) : 1;

  const listado = await actionGetListado({ page, limit: NEWS_ITEMS_PER_PAGE });

  const noticias = listado?.noticias ?? [];
  const pagination = listado?.pagination;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: noticias.map((noticia, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "BlogPosting",
        headline: noticia.titulo,
        image: noticia.foto,
        datePublished: noticia.fecha_publicacion,
        url: `${SITE_URL}/news/${noticia.slug}`,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col justify-between bg-offwhite text-slate-ink">
      <SiteNav alwaysSolid />

      <main className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-8 md:px-10 md:pt-12">
        <div className="flex flex-col gap-6 border-b border-slate-ink/15 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow text-[10px] uppercase text-wine">
              Editorial &amp; Contenido
            </span>
            <PageHeading
              className="display-xl mt-2 text-4xl font-black text-slate-ink md:text-6xl"
              style={{ WebkitTextStroke: "0.8px currentColor" }}
            >
              MBN News
            </PageHeading>
          </div>
        </div>

        {noticias.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {noticias.map((noticia) => (
              <NewsCard
                key={noticia.slug}
                slug={noticia.slug}
                image={noticia.foto}
                title={noticia.titulo}
                date={noticia.fecha_publicacion}
                excerpt={noticia.contenido_corto}
              />
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center font-lato text-sm font-semibold uppercase tracking-widest text-slate-ink/50">
            No hay noticias publicadas en este momento.
          </div>
        )}

        {pagination && pagination.total_pages > 1 && (
          <PaginacionNoticias
            currentPage={pagination.actual_page}
            totalPages={pagination.total_pages}
          />
        )}
      </main>

      <SiteFooter />
      <JsonLd data={itemListJsonLd} />
    </div>
  );
}
