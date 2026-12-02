<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Contexto y fuentes de verdad
- Este repo es el sitio real en Next.js: artistas, booking, radio, medios, noticias, eventos, awards y servicios.
- El prototipo visual aprobado está en `../rhythm-and-sound-hub/` (Vite + TanStack Router). Es la referencia para estilos, assets y layout; copia los assets a `public/assets/`, nunca los referencies cross-directory.
- `mocks/` ya no alimenta las páginas: solo se importan `mocks/brand/*` (logo) y `mocks/media/*` (fallbacks del Hero). La data real viene de `actions/`; no asumas mocks en listados.
- `README.md` es boilerplate de create-next-app (menciona Geist) y `docs/features/*` son planes históricos de la fase de mocks: pueden contradecir el código actual (p. ej. `feature-08-mbn-awards.md` aún describe `ganadores`/`video_enlace`). Prioriza `actions/` + `interfaces/` y, para endpoints, `docs/DOCUMENTACION_API_COMPLETA.md`.
- `feature-12-seo-global.md` todavía propone un middleware de redirecciones, pero la API retiró ese módulo; no lo implementes.

## Comandos y verificación
- `npm run dev` — Next.js 16.4.5 con Turbopack. `next dev` reescribe el bloque `nextjs-agent-rules` de este archivo; no lo borres.
- `npm run lint` — ESLint CLI (`eslint.config.mjs`); en Next 16 ya no existe `next lint`.
- `npm run build` — compila y ejecuta TypeScript; úsalo como typecheck. No hay scripts `typecheck` ni `test`, ni runner de tests configurado.

## Stack y configuración
- Next.js 16.4.5 App Router + React 19.3 + TypeScript estricto. El alias `@/*` apunta a la raíz del repo.
- Tailwind v4 sin `tailwind.config`: tokens (`--obsidian`, `--gold`, etc.), `@theme inline` y utilidades (`display-xl`, `eyebrow`, `card-dark`, `card-light`, `font-lato`) viven en `app/globals.css`. El loader `@tailwindcss/turbopack` está en `next.config.ts`; no lo quites.
- `cacheComponents` y `partialPrefetching` están activos. En páginas, `params` y `searchParams` son `Promise` (`const { slug } = await params`); los listados envuelven su parte async en `<Suspense>` con skeleton.
- `.env` (ignorado por git) define `API_URL` y `REVALIDATION_SECRET`; `.env.example` los documenta. `API_URL` es solo de servidor (no `NEXT_PUBLIC`). Si falta, `consts/api/const-api.ts` usa producción (`https://api.mbnecuador.com`).
- `images.remotePatterns` en `next.config.ts` cubre `opme.mbnecuador.com`, el host de `API_URL` y `localhost:3000`. Si agregas otro CDN/host, decláralo ahí o `next/image` falla.
- `serverActions.bodySizeLimit` es 25 MB por el formulario de registro (audio MP3 hasta 15 MB + imagen 5 MB).

## Datos, actions y caché
- Las páginas son Server Components y no llaman al backend directamente. Toda lectura/escritura pasa por `actions/<dominio>/action-*.ts`; los Client Components se reservan para interacción (players, formularios, filtros).
- Lecturas: `safeApiGet`/`apiGet` de `helpers/api/helper-api-fetch.ts` + `"use cache"`, `cacheLife("max")` y tags de `consts/api/const-cache-tags.ts`. `safeApiGet` devuelve `null` en error; las actions envuelven y devuelven `null`/fallback.
- Mutaciones: `"use server"` + `apiPost`; tras escribir, invalida con `updateTag(...)`. El CRM externo invalida con `POST/GET /api/revalidate` (`app/api/revalidate/route.ts`) usando `x-revalidate-secret` o `Authorization: Bearer`; allí se usa `revalidateTag(tag, { expire: 0 })` y solo se aceptan tags conocidos (incluye alias y prefijos de detalle).
- Adapta la respuesta cruda en la action (números, strings, arrays seguros) y expón una interfaz limpia desde `interfaces/<dominio>/interface-*.ts`; no adaptes la API en los componentes.
- El rate limit global es 3000 req/15 min por IP: mantén las lecturas cacheadas y evita refetch por navegación.

## Sitio y rutas
- El nav (`components/layout/site-nav.tsx`) es un Server Component async que consulta `actionGetMenuEvento()` en cada página para agregar el evento especial; el menú construido se pasa al client nav. No lo conviertas a client sin mover ese fetch.
- Rutas de artistas: `/artistas-nacionales` y `/artistas-internacionales` (no `/artistas/nacionales`); el registro vive en `/artistas/registro`. `/evento-especial` es una ruta estática y `/eventos` es el listado.
- `app/artistas-nacionales/[slug]` y `app/artistas-internacionales/[slug]` comparten `components/artists/detalle-lanzamiento.tsx`. La biografía se recorta midiendo la portada marcada con `[data-artist-cover]` desde `components/artists/artista-biografia.tsx`; si mueves la imagen o quitas ese atributo, el "Ver más" deja de funcionar. YouTube/Spotify se ocultan si no hay ID/URL válidos y el bloque restante se centra.

## Tipografía y cards
- Todo el texto de la página va en Lato (`--font-lato`, cargado en `app/layout.tsx`; utilidad `font-lato`). La base `html`, `--font-sans` y `eyebrow` en `globals.css` ya apuntan a Lato; no cargues ni uses Manrope.
- `display-xl` fija Anton para los títulos de impacto; para un título en Lato combínalo con `font-lato` (patrón actual de las secciones). No introduzcas otra fuente.
- Cards de noticias: usa `card-light` (sombra/elevación del prototipo, hover rojo `#f51e45`) y el espaciado `p-5` con `leading-tight`; no las reemplaces por `shadow-sm`/`hover:shadow-md` ad hoc.

## Home: Medios MBN y evento especial
- La sección "Medios MBN" del Hero tiene 3 o 4 cards: TV, Radio, News y, como 4.ª, el evento especial (Booking no ocupa ese lugar).
- Llama a `actionGetMenuEvento()` (`GET /api/inicio/menu-evento`). Solo si `activo` es true, llama a `actionGetEventoEspecialCard()` (`GET /api/inicio/evento-especial`) y renderiza la 4.ª card; si es false, muestra 3 cards y la grilla en 3 columnas.
- La card vive en `components/home/special-event-media-card.tsx`: usa `titulo` y `foto`; siempre enlaza a `/evento-especial` (ignora `slug` y `link1`). Si existe `link2`, agrega un botón externo dorado con el texto "Regístrate" (mismo `--gold` del tema). No dupliques el evento como banner en la cartelera.

## Página de evento especial
- Orden obligatorio en `/evento-especial`: título, fecha, lugar, foto principal, descripción y luego el collage.
- La página usa `actionGetEventoEspecial()` (`GET /api/evento-especial`), no la tarjeta del inicio. `EventoEspecialMainImage` renderiza `foto_principal`; `EventoEspecialCollage` usa solo `collage_fotos` (la action recorta a máximo 5) y las layouts cubren 1, 2, 3, 4 y 5 fotos sin huecos, con stack en móvil y `next/image` con `sizes`.
- `url_externa` alimenta el CTA externo; si no existe, usa el fallback interno actual. Mantén el JSON-LD `Event` y el canonical.

## MBN Awards
- `/awards` (hub) arranca en modo `all` (sin `anio` o `?anio=all`): `actionGetGaleriaTodos()` (`GET /api/mbn-awards/todos`) alimenta el collage general; al filtrar por año usa `actionGetDetalle()`. `/awards/[anio]` es el detalle de esa gala (`actionGetDetalle()`, `GET /api/mbn-awards/detalle/:identificador`, acepta año o `awa_id`).
- El detalle devuelve `{id, anio, alt, fotos, link_album}` y el hub `todos` `{total_fotos, galeria}`; ya no hay `ganadores` ni `video_enlace`. `ganador-card.tsx` y `awards-video.tsx` son restos históricos: no los reintroduzcas.
- El collage general debe verse bien con **1–15 fotos** y el detalle con **1–4**: `AwardsGallery` (`components/awards/awards-gallery.tsx`) elige una receta exacta por cantidad y alterna el destacado izquierda/derecha. No lo reemplaces por columnas CSS ni por una grilla fija de 3/4; usa `next/image` con `fill`, `sizes` y 2 columnas en móvil.
- `FiltroAnios` es client y navega a `/awards?anio=...`; hoy no enlaza a `/awards/[anio]` (el detalle se abre por URL directa). No conviertas el hub a client.

## SEO (obligatorio en todas las páginas)
- URL canónica, title/description/keywords únicos, Open Graph/Twitter Card, `alt` descriptivo y un solo `<h1>`.
- JSON-LD con `components/seo/json-ld.tsx`; el contenido clave debe renderizarse en servidor.
- Al crear una ruta, agrégala a `app/sitemap.ts`.

## Convenciones y librerías
- Nombres de archivo en kebab-case con sufijo de tipo (`componente-uno.tsx`, `interface-uno.ts`, `hook-uno.ts`, `helper-uno.ts`, `action-uno.ts`, `const-uno.ts`). Código (variables, tipos, funciones) en inglés; textos de UI y nombres de archivo pueden ir en español.
- Usa `components/`, `hooks/`, `helpers/`, `stores/`, `consts/`, `actions/`, `interfaces/`; siempre dentro de una subcarpeta de dominio, nada suelto en la raíz. Para compartidos se admiten `common`, `ui` y `layout`.
- Formularios: `react-hook-form`; notificaciones: `sonner`; iconos: `react-icons`.
- Ramas: `feature/...`, `fix/...`, `docs/...`, `chore/...`.
