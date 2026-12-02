# Feature: Booking (Catálogo y detalle de contratación)

> **API de producción:** `https://api.mbnecuador.com` (endpoints públicos, sin JWT).
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/booking.index.tsx` y `booking.$id.tsx` (+ `CatalogArtistCard`, `MiniAudioPlayer`, `Pagination`).
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

- **Listado** (`/booking`, fondo oscuro `bg-obsidian`): catálogo de artistas contratables con filtro por género (chips de selección única, opción `all`), búsqueda en tiempo real por nombre/descripción y paginación (9 por página en el prototipo; la API entrega 12).
- **Detalle** (`/booking/[slug]`, claro `bg-[#fafafa]`): ficha de contratación con foto de perfil grande, descripción del artista (`acerca_del_artista`), mini-players de audio para `cancion_1` y `cancion_2`, tags de género, ciudad/país y CTA de contacto por WhatsApp (número constante del prototipo `593990000000`; confirmar con el equipo el número real). Estado 404 con tarjeta “Artista no encontrado” y botón de regreso.

## Rutas Next.js

- `app/booking/page.tsx` → listado
- `app/booking/[slug]/page.tsx` → detalle (el `slug` de la API es el identificador; soporte también por ID si el CMS lo necesita — el endpoint acepta ID o slug)

## Endpoints (públicos, GET)

| Action | Endpoint | Nota |
|---|---|---|
| `actions/booking/action-get-generos.ts` | `GET /api/booking/generos` | `[{title, value}]` opciones del filtro (la API separa géneros compuestos en palabras individuales; usar `value` para el query `genero`) |
| `actions/booking/action-get-listado.ts` | `GET /api/booking?page&limit&genero&busqueda` | `{artistas: [{id, slug, foto, nombre, genero_musica, acerca_del_artista, seo_descripcion}], pagination}` |
| `actions/booking/action-get-detalle.ts` | `GET /api/booking/detalle/:identificador` | `{success, id, slug, nombre, colaboradores, acerca_del_artista, seo_descripcion, genero_musica_artista, ciudad, pais, foto_perfil, cancion_1, cancion_2}` (404 si no existe o inactivo) |

Filtrado: `genero` y `busqueda` viajan como query params del backend; el front solo mantiene el estado del filtro y la búsqueda delega en la API (debounce ~300ms si es client-side).

## Estructura de archivos

```
actions/booking/           action-get-generos.ts, action-get-listado.ts, action-get-detalle.ts
interfaces/booking/        interface-booking.ts
components/booking/        booking-card.tsx, filtro-generos.tsx,
                           booking-player-mini.tsx, cta-whatsapp.tsx
hooks/booking/             hook-use-audio-mini.ts (player compartido)
consts/booking/            const-whatsapp.ts (número y mensaje prellenado)
```

## Indicaciones de implementación

1. Listado server-rendered con `searchParams` (page, genero, busqueda) tal como en la feature de lanzamientos; filtros en la URL (indexable y compartible).
2. Los mini-players de audio del detalle usan los URLs absolutos `cancion_1`/`cancion_2` (MP3 servidos por la API); tratar `cancion_2` como opcional (puede ser null si el CMS no la cargó — ocultar el player).
3. CTA WhatsApp: `https://wa.me/<numero>?text=<mensaje prellenado con el nombre del artista>` (usar `encodeURIComponent`).
4. Filtro de géneros: consumir `/api/booking/generos` una vez (valor cacheable) en lugar de derivarlo del listado.
5. Estados: skeleton en carga, vacío (“No hay artistas para este género”), 404 del detalle.

## SEO (obligatorio)

**Listado:**
- `title` = `Booking de Artistas — Contrata Talentos | MBN Ecuador`; `description` orientada a contratación de artistas para eventos/festivales; canonical a `/booking` sin query.
- No indexar variaciones con filtro: usar canonical unificada a `/booking`; no aplicar `noindex`.
- JSON-LD `ItemList` con los artistas de la página.

**Detalle (`generateMetadata`):**
- `title` = `<nombre> — Contratación y Booking | MBN Ecuador`; `description` = `seo_descripcion` de la API (fallback: `acerca_del_artista` recortado ≤160 chars).
- canonical = `/booking/<slug>`; `openGraph.images` = `[foto_perfil]` (URL absoluta de la API); `twitter.card` = `summary_large_image`.
- Un solo `<h1>` = nombre del artista; “Acerca del artista” como `<h2>`.
- JSON-LD `MusicGroup` (`name`, `image`, `genre` = genero_musica_artista, `homeLocation`/`location` si aplica) + `BreadcrumbList` (Inicio → Booking → Artista).
- `next/image` con `alt` = `Foto de perfil de <nombre>, artista de booking de MBN`.
