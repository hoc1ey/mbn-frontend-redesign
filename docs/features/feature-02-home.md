# Feature: Home (Página de Inicio)

> **Fase actual (de momento):** la Home consume **data ficticia clonada desde el prototipo** (`../../../rhythm-and-sound-hub/src/components/site/data.ts`) en un directorio `mocks/`. La integración con la API queda documentada al final como **Fase 2**.
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/index.tsx` + componentes en `../components/site/` (`Hero`, `Banners`, `News`, `Events`, `BrandLogos`, `SiteFooter`).
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/` (kebab-case con sufijo de tipo, dominios por carpeta, actions, SEO).

---

## Descripción

La Home es una página editorial oscura (`bg-obsidian`) organizada en filas verticales:

1. **Hero**: 4 tarjetas de las redes MBN (Radio, TV, News, Booking — `heroMediaConfig`) + carrusel de lanzamientos (artistas nacionales e internacionales) + tarjetas destacadas de Booking (`bookingsRecent`).
2. **Banners**: carrusel de banners promocionales (`banners`: 3 imágenes).
3. **News**: grid de las últimas noticias (`news`, primeras 3 del mock en el prototipo).
4. **Events**: cartelera lateral — lista vertical de eventos con foto, fecha, lugar y tag (`events`).
5. **BrandLogos**: banda de logos de marca (`brandLogos`, 8 logos MBN) + partners (`partners`, 4 marcas aliadas).

## Fase 1 — Elabora los mocks (clonar `data.ts` del prototipo)

### Paso 1: copiar assets

Copiar TODAS las imágenes usadas por los mocks desde `rhythm-and-sound-hub/src/assets/` hacia `mbn-frontend-redesign/public/assets/` (mantener los nombres de archivo originales: `nat-1.jpg`, `intl-1.jpg`, `book-*.jpg`, `news-*.jpg`, `event-*.jpg`, `banner-*.jpg`, `logo-*.png`, `partner-*.png`, `mbn-hero-logo.png`, etc.).

- En Next.js no existen imports de imagen estilo Vite: cada mock debe referenciar las imágenes como **string de ruta pública** `/assets/nat-1.jpg` (no imports).
- Nunca referenciar los assets del prototipo cross-directory (`../rhythm-and-sound-hub/...` está prohibido).

### Paso 2: crear el directorio `mocks/` con dominios

`mocks/` es un directorio de primer nivel del proyecto (al nivel de `app/`, `components/`, `actions/`). Aplica la misma regla de AGENTS.md: archivos kebab-case con sufijo de tipo y SIEMPRE dentro de una subcarpeta de dominio (nada suelto en la raíz de `mocks/`). El contenido del código en inglés.

Mapeo completo de los exports de `data.ts` (no recortar datos — llevar el set completo):

| Origen (data.ts) | Destino | Contenido |
|---|---|---|
| `type Artist` | `mocks/artists/interface-artist.ts` | interfaz del artista (name, genre, origin, image, year, featured, songTitle, socials…) |
| `nationalArtists` | `mocks/artists/const-national-artists.ts` | artistas nacionales con imagenes `/assets/nat-*.jpg` |
| `internationalArtists` | `mocks/artists/const-international-artists.ts` | internacionales con `/assets/intl-*.jpg` |
| `type ArtistDetailData` + `sampleArtistDetail` | `mocks/artists/interface-artist-detail.ts` y `mocks/artists/const-artist-detail.ts` | ficha de detalle (la define la feature de detalle de artista; se crea aquí para no duplicarla más adelante) |
| `type BookingArtist` + `type TrackPreview` | `mocks/booking/interface-booking.ts` | tipos del catálogo de booking |
| `bookingsRecent` | `mocks/booking/const-booking-recent.ts` | artists destacados de booking con `/assets/book-*.jpg` |
| `type NewsArticle` | `mocks/news/interface-news-article.ts` | tipo de artículo (incluye `contentHtml`) |
| `news` | `mocks/news/const-news-articles.ts` | artículos con `/assets/news-*.jpg` |
| `events` | `mocks/events/const-events.ts` | cartelera con `event-1.jpg` / `event-2.jpg` |
| `banners` | `mocks/media/const-banners.ts` | 3 banners con `/assets/banner-*.jpg` y sus `alt` |
| `heroMediaConfig` | `mocks/media/const-hero-media.ts` | config de las 4 redes MBN del Hero (radio stream, TV video id, etc.) |
| `brandLogos` | `mocks/media/const-brand-logos.ts` | 8 logos MBN |
| `type Partner` | `mocks/partners/interface-partner.ts` | tipo partner |
| `partners` | `mocks/partners/const-partners.ts` | 4 partners con `/assets/partner-*.png` |
| `mbnBrandLogo` | `mocks/brand/const-brand-logo.ts` | logo oficial (`/assets/logo-1.png`); lo consumen SiteNav/SiteFooter |

Estructura resultante:

```
mocks/
  artists/    interface-artist.ts, interface-artist-detail.ts,
              const-national-artists.ts, const-international-artists.ts, const-artist-detail.ts
  booking/    interface-booking.ts, const-booking-recent.ts
  news/       interface-news-article.ts, const-news-articles.ts
  events/     const-events.ts
  media/      const-banners.ts, const-hero-media.ts, const-brand-logos.ts
  partners/   interface-partner.ts, const-partners.ts
  brand/      const-brand-logo.ts
```

Nota: los demás datasets de `data.ts` que no usa la Home (`servicesList`, `culturalProjects`, `socialProjects`) NO se copian aquí — pertenecen a sus features (`feature-09-servicios.md`, `feature-11-paginas-institucionales.md`), donde se crearán en `mocks/servicios/`, `mocks/projects/` siguiendo el mismo patrón.

## Fase 1 — Home sobre mocks

### Rutas Next.js

- `app/page.tsx` → `/` (Server Component).

### Consumo de datos

- Los componentes de la Home importan **directo de `mocks/`** (es data local, no backend). No crear actions para mocks.
- Cuando el backend esté listo, la fase 2 introducirá las actions y solo habrá que cambiar los imports por llamadas a esas actions (manteniendo los componentes intactos).

### Estructura de archivos

```
components/home/            hero.tsx, banners-slider.tsx, news-grid.tsx,
                            events-column.tsx, brand-logos-row.tsx
components/artists/         artista-card-mini.tsx (tarjeta del carrusel Hero)
components/booking/         booking-card-mini.tsx
components/news/            news-card.tsx
components/events/          event-card.tsx
```

### Indicaciones de implementación

1. Usar los datos de `mocks/` tal cual están (nombres, cantidades, textos) — el objetivo de esta fase es replicar el prototipo pixel-perfect, no "mejorar" la data.
2. Carrusel: scroll horizontal con botones en desktop y snap-scroll en mobile, igual que el prototipo; implementarlo con CSS/Tailwind, sin librería nueva.
3. Enlaces internos de tarjetas: apuntar a las rutas finales (`/artistas/nacionales/[slug]`… según la feature correspondiente); mientras existan, coinciden con el `id` del mock (ya es un slug, ej. `tato-mena`).
4. El stream de radio del Hero (`heroMediaConfig.radio.streamUrl`) y el video de MBN TV (`youtubeVideoId`) se usan tal cual, son valores reales de producción elegidos por el equipo.
5. `mocks` es data de solo lectura: no mutar, no filtrar/copiar por estado; el Server Component calcula slices si hace falta (ej. `news.slice(0, 3)`).
6. Todas las imágenes se renderizan con `next/image`; si una foto local rompe el aspect ratio, ajustar con `object-cover` y no editar la imagen.

## Fase 2 — Integración API (documentada para cuando backend esté listo)

Cuando se habilite la API de producción (`https://api.mbnecuador.com`, todos los endpoints públicos sin JWT), esta es la matriz de reemplazo. Crear las actions y cambiar los<Q de datos de cada sección; los archivos `mocks/` se conservan como fallback visual.

| Sección Home | Action (futura) | Endpoint |
|---|---|---|
| Carrusel Hero | `actions/inicio/action-get-lanzamiento-destacados.ts` | `GET /api/inicio/ultimos-lanzamientos` (6 ítems `{id, slug, foto, nombre, cancion, tipo, pais, fecha_estreno}`) |
| Tarjetas Booking | `actions/inicio/action-get-booking-popular.ts` | `GET /api/inicio/booking-popular` (3 ítems `{id, slug, foto, nombre, acerca_del_artista}`) |
| Banners | `actions/inicio/action-get-banners.ts` | `GET /api/inicio/banners` (`{id, foto}`) |
| News | `actions/inicio/action-get-noticias.ts` | `GET /api/inicio/ultimas-noticias` (3 ítems `{id, slug, foto, titulo, fecha_publicacion, contenido_corto}`) |
| Events | `actions/inicio/action-get-cartelera.ts` | `GET /api/inicio/cartelera-recomendados` (`{car_id, titulo, lugar, fecha, foto, slug}`) |
| BrandLogos/Partners | `actions/inicio/action-get-patrocinadores.ts` | `GET /api/inicio/patrocinadores` (`{nombre, link, foto}`) |
| (extra) Video destacado | `actions/inicio/action-get-video-destacado.ts` | `GET /api/inicio/video-destacado` (`{titulo, enlace_youtube}`) |
| (extra) Premios | `actions/inicio/action-get-premios-anios.ts` | `GET /api/inicio/premios-anios` (`{anio, slug}`) |

Detalles de integración:
- Los campos `foto` de la API llegan como **URL absoluta del backend** (ej. `https://api.mbnecuador.com/MBN/Banners/1/banner-xxx.webp`); a diferencia de los mocks (rutas `/assets/...`), aquí hace falta `images.remotePatterns` en `next.config.ts`.
- Fetch en paralelo (`Promise.all`) y con `<Suspense>` por sección (`cacheComponents: true` en Next 16); un endpoint caído no debe romper el resto de la página.
- Rate limit: 1000 requests / 15 min por IP sobre `/api/*` — la Home debe cachearse, no refetchear por navegación.

## SEO (obligatorio)

- `metadata` estática en `app/page.tsx` (NO depender de datos dinámicos para los metadatos):

```ts
export const metadata: Metadata = {
  title: "MBN Ecuador — Mis Bandas Nacionales | Radio, Booking y Música",
  description:
    "Música ecuatoriana: catálogo de artistas nacionales e internacionales, lanzamientos, booking, eventos y noticias.",
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "es_EC", url: "/" },
  twitter: { card: "summary_large_image" },
};
```

- Un solo `<h1>` en la página (nombre del sitio en el Hero). Títulos de secciones (“Últimas noticias”, “Cartelera”, etc.) son `<h2>`.
- JSON-LD `Organization` (nombre, url, `sameAs` con redes del footer) + `WebSite` en la Home — ver `feature-12-seo-global.md`.
- Todas las imágenes con `alt` descriptivo; aprovechar los `alt` ya escritos en los mocks de `banners` y reescribir los faltantes según cada artista/noticia del mock.
- Enlaces internos de tarjetas usando slug (coincide con canonicals y destinos de redirecciones SEO), nunca por ID numérico.
