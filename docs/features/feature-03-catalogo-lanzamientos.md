# Feature: Catálogo de Lanzamientos (Artistas Nacionales e Internacionales)

> **API de producción:** `https://api.mbnecuador.com` (endpoints públicos, sin JWT).
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/artistas/nacionales.tsx`, `internacionales.tsx` y `$id.tsx` (+ `CatalogArtistCard`, `Pagination`, `ArtistCtaBanner` en `../components/site/`).
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

Catálogo paginado de artistas aprobados, dividido en dos secciones:

- **Nacionales** (`tipo = nacional`) e **Internacionales** (`tipo = internacional`): grid de tarjetas con foto, nombre, canción y país; controles de orden cronológico (más recientes / más antiguos), filtro por año de inicio (`anio_inicio`) y paginación (el prototipo usa 9 por página; la API entrega 12 por página por defecto — respetar el `limit` de la API salvo decisión de diseño en contra).
- **Detalle de artista**: ficha completa con player de audio (play/pause, barra de progreso), biografía/descripción de la canción, metadatos (género, estreno, país), foto de perfil grande y botones de redes sociales.

## Rutas Next.js

IMPORTANTE: los destinos de las redirecciones SEO (migración desde WordPress) usan el patrón `/artistas-nacionales/<slug>` (ver ejemplo en §16 de la documentación de la API). Antes de fijar las rutas definitivas, consultar `GET /api/redirecciones/admin` para ver los destinos reales registrados y alinear:

- `app/artistas-nacionales/page.tsx` → listado nacional
- `app/artistas-internacionales/page.tsx` → listado internacional
- `app/artistas-nacionales/[slug]/page.tsx` y `app/artistas-internacionales/[slug]/page.tsx` → detalle (según el patrón confirmado por las redirecciones; si el equipo prefiere `app/lanzamientos/[slug]` único, documentarlo aquí y en el middleware de redirecciones)

## Endpoints (públicos, GET)

| Action | Endpoint | Nota |
|---|---|---|
| `actions/lanzamientos/action-get-listado.ts` | `GET /api/lanzamientos?page&limit&anio&tipo&orden` | `{lanzamientos: [...], pagination: {total_records, total_pages, actual_page, limit}}`. Ítems: `id, slug, foto (absoluta), nombre, cancion, tipo, pais, fecha_estreno, seo_descripcion`. `tipo` ∈ `nacional \| internacional \| todos`; `orden` ∈ `desc \| asc` |
| `actions/lanzamientos/action-get-detalle.ts` | `GET /api/lanzamientos/detalle/:identificador` | Acepta ID numérico o slug. Devuelve ficha completa: `audio_preview, foto_perfil, url_spotify, url_youtube, url_redes_sociales, colaboradores, descripcion_cancion, seo_descripcion, genero, estreno, pais, tipo, slug` |

## Estructura de archivos

```
actions/lanzamientos/        action-get-listado.ts, action-get-detalle.ts
interfaces/lanzamientos/     interface-lanzamiento.ts, interface-pagination.ts
components/artists/          artista-card.tsx, artista-player-audio.tsx,
                             filtro-anios.tsx, cta-registro.tsx (banner hacia /artistas/registro)
hooks/lanzamientos/          hook-use-audio-player.ts (play/pause/seek compartido)
consts/lanzamientos/         const-orden.ts ("desc" | "asc")
```

## Indicaciones de implementación

1. Fetch del lado servidor: los `searchParams` de la página (page, año, orden) alimentan la action y el servidor renderiza. La paginación y filtros deben reflejarse en la URL (`?page=2&anio=2024&orden=asc`) para que sean indexables y compartibles. En Next 16 `searchParams` llega como promesa.
2. El prototipo filtra client-side; en el sitio real el filtrado y orden lo hace la API con `anio` y `orden`. Solo el UI del filtro es client-side.
3. Tarjeta: replicar `CatalogArtistCard` — hover con elevación, proporción 4:5, nombre en Lato black, canción con marquesina si excede el ancho.
4. Detalle: replicar `$id.tsx` — player de audio HTML5 (el audio es MP3 servido estáticamente por la API), enlaces sociales con iconos de `react-icons` (Spotify, YouTube, Instagram), breadcrumb/botón "Volver".
5. Estados: loading (skeleton), vacío ("Aún no hay lanzamientos en esta categoría"), 404 en detalle (página propia como en el prototipo).
6. Si la API falla, las actions devuelven `null` y la página muestra estado vacío; nunca romper la build.

## SEO (obligatorio)

**Páginas de listado:**
- `metadata` estática por listado: `title` = `Artistas Nacionales — Lanzamientos | MBN Ecuador` (y su equivalente para internacionales); `description` orientada a música ecuatoriana / artistas internacionales; `alternates.canonical` apunta a la ruta del listado, sin `page` ni filtros (canonical no debe variar con la paginación).
- No usar `noindex` en páginas paginadas; la variación de contenido por página es válida.
- JSON-LD `ItemList` con los artistas de la página actual (nombre + url del detalle).

**Detalle (`generateMetadata` con datos de la API):**

```ts
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const artist = await actionGetDetalle((await params).slug);
  return {
    title: `${artist.nombre} — ${artist.cancion} | MBN Ecuador`,
    description: artist.seo_descripcion, // extracto SEO (≤120 chars) provisto por la API
    alternates: { canonical: `/artistas-nacionales/${artist.slug}` },
    openGraph: { images: [artist.foto_perfil], type: "music.song" },
    twitter: { card: "summary_large_image", images: [artist.foto_perfil] },
  };
}
```

- Un solo `<h1>` = nombre del artista; título de la canción en `<h2>`.
- JSON-LD `MusicGroup` (`name`, `image` = foto_perfil, `genre`, `sameAs` con spotify/youtube/instagram) y `MusicRecording` cuando hay canción destacada (`byArtist`).
- Si `seo_descripcion` viene vacía, recortar `descripcion_cancion` a ≤160 chars.
- `next/image` con `alt` descriptivo: `Foto promocional de <nombre>`.
