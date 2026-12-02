# Feature: MBN Awards (Galería y detalle por año)

> **Fase 1 (de momento):** galería con data mock del prototipo (fotos Unsplash + años 2006–2015). Fase 2 documentada abajo con el endpoint real de producción.
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/awards.tsx`.
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

Página oscura (`bg-obsidian`) con cabecera “MIS BANDAS NACIONALES AWARDS”, selector de año (`Todos`, `2015` … `2006`), collage tipo mosaico de fotos con aspect-ratios variados (4:5, 16:9, square, 3:4) y, al filtrar por año, grid de fotos de esa edición. Botón externo “Galería Completa” a la página de fotos de Facebook de MBN (`https://www.facebook.com/MBNEcuador/photos`). En el prototipo “Todos” muestra 1 foto por año (máx 15).

⚠️ El prototipo SOLO tiene galería de fotos; la **ficha de gala con ganadores** (título, descripción, video, lista de ganadores por categoría) es el contenido que la API provee y que el rediseño debe incorporar como vista de detalle por año — no existe en el prototipo, definir el diseño basándose en el estilo del sitio (cards estilo oscuro, display XL, tags dorados `gold`).

## Rutas Next.js

- `app/awards/page.tsx` → galería / hub de ediciones
- `app/awards/[anio]/page.tsx` → detalle de una gala (año o ID; la API acepta ambos, ej. `2025`)

## Fase 1 — Mocks

```
mocks/awards/
  interface-award-photo.ts        ({id, year, url, aspect})
  const-award-photos.ts           (las 20 fotos mock del prototipo; descargar de Unsplash a public/assets/awards-photo-<n>.jpg
                                   o mantener las URLs externas — preferir descarga local)
```

- Tabla de años mock: no hay detalle por año (solo fotos); el detalle con mock simple queda pendiente de diseño.

## Fase 2 — Integración API

| Action | Endpoint (producción, público) | Uso |
|---|---|---|
| `actions/awards/action-get-anios.ts` | `GET https://api.mbnecuador.com/api/inicio/premios-anios` | Años disponibles para el selector: `[{anio, slug}]` |
| `actions/awards/action-get-detalle.ts` | `GET https://api.mbnecuador.com/api/mbn-awards/detalle/:identificador` | Ficha completa de la gala: `{id, anio, titulo, descripcion, seo_descripcion, foto_principal (absoluta), video_enlace, slug, ganadores: [{id, nombre_artista, categoria, descripcion, foto_artista}]}`. 400 si el identificador no es ID ni año; 404 si no existe o inactiva |

- La galería de fotos del prototipo carece de endpoint propio: las fotos de gala están en `foto_principal` de la ficha y en las fotos de ganadores. Para la galería por año usar las fotos de los ganadores de esa edición; el collage del prototipo se adapta en fase 2 (definir con el equipo qué alimenta el mosaico).

## Estructura de archivos

```
actions/awards/          action-get-anios.ts, action-get-detalle.ts        (fase 2)
interfaces/awards/       interface-award-gala.ts, interface-award-ganador.ts
components/awards/       awards-gallery.tsx, filtro-anios.tsx (variante del de lanzamientos),
                         gala-header.tsx, ganador-card.tsx, awards-video.tsx (embed del video_enlace)
mocks/awards/            interface-award-photo.ts, const-award-photo.ts
```

## Indicaciones de implementación

1. Galería (fase 1): replicar el collage con aspect-ratios falsos del mock y hover de zoom suave; selector de año en pills doradas.
2. Detalle (fase 2): cabecera con `foto_principal` de fondo + `titulo` display XL, `descripcion`, embed de `video_enlace` (YouTube, mismo helper de conversión del Home) y grid de `ganadores` con foto, categoría y reconocimiento.
3. El botón “Galería Completa” → Instagram/Facebook de MBN externo (mismo href del prototipo; confirmar con el equipo).
4. El selector de años y las rutas dinámicas usan `slug`/`anio` de la API (`/awards/2025`), nunca `awa_id`.

## SEO (obligatorio)

**/awards (hub):**
- `title` = `MBN Awards — Premios a la Música Ecuatoriana | MBN Ecuador`; keywords: premios música ecuatoriana, MBN Awards galardonados; canonical `/awards`.
- Un `<h1>` = título de la cabecera (“Mis Bandas Nacionales Awards”).

**/awards/[anio] (`generateMetadata` con la ficha de la API):**
- `title` = `<titulo de la gala> | MBN Awards`; `description` = `seo_descripcion` (o `descripcion` recortada ≤160); canonical `/awards/<anio>`.
- `openGraph.images` = `[foto_principal]` (URL absoluta de la API); Twitter `summary_large_image`.
- Un solo `<h1>` = `titulo` de la gala; “Ganadores” como `<h2>`.
- JSON-LD `ItemList` de ganadores o `Event` (name = titulo, startDate = año) + `BreadcrumbList` (Inicio → MBN Awards → Gala).
- `next/image` con `alt` = `<nombre_artista> — ganador categoría <categoria>, MBN Awards <anio>`.
