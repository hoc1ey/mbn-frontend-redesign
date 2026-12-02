# Feature: Eventos (Cartelera pública)

> **Fase 1 (de momento):** data ficticia clonada del prototipo en `mocks/events/` (ya definida en `feature-02-home.md`) + página de evento especial con mock local. Fase 2 documentada abajo con el endpoint real de producción.
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/eventos.tsx` y `evento-especial.tsx`.
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

- **`/eventos`** (claro, `bg-offwhite`): lista paginada de eventos MBN (4 por página) con foto grande, fecha, lugar, tag y descripción.
- **`/evento-especial`** (oscuro, `bg-obsidian`): landing de un evento único destacado (ej. “MBN FEST 2026”) con cabecera display XL gigante, metadatos de fecha/lugar, descripción y collage de fotos (1 grande + 3 menores). En el prototipo la data es un objeto local; el nav lo marca con `isSpecial: true` cuando está activo (`activeEvent` en `SiteNav`).

## Rutas Next.js

- `app/eventos/page.tsx` → listado
- `app/evento-especial/page.tsx` (ruta independiente, como el prototipo)

## Fase 1 — Mocks

- `mocks/events/const-events.ts` ya se crea en `feature-02-home.md` (4 eventos con `event-1.jpg`/`event-2.jpg`).
- Para el evento especial: `mocks/events/const-evento-especial.ts` con el objeto `specialEvent` del prototipo (`title`, `date`, `location`, `description`, `photos`). Las fotos de Unsplash del prototipo pueden descargarse a `public/assets/` (nombrarlas `event-special-1.jpg`, …) o mantenerse como URL externa — preferir descarga local para que no dependa de terceros.

## Fase 2 — Integración API

| Item | Valor |
|---|---|
| Action | `actions/eventos/action-get-eventos.ts` |
| Endpoint | `GET https://api.mbnecuador.com/api/eventos` (público) |
| Respuesta | Array `{id, nombre, foto (absoluta), descripcion, seo_descripcion, mensaje}` |
| Home | La cartelera vigente del Home usa `GET /api/inicio/cartelera-recomendados` (doble filtro: activo + fecha ≥ hoy) — ya definida en `feature-02-home.md` |
| Paginación | La API devuelve el catálogo completo; paginar client-side como el prototipo (4/página) o cargar todo |

Nota: el CMS sirve esta lista (tabla `eventos`, estado `inactivo`/`activo`). Si el evento especial requiere gestionarse desde el CMS, definirlo con backend (no existe endpoint dedicado aún; no inventarse).

## Estructura de archivos

```
actions/eventos/           action-get-eventos.ts            (fase 2)
interfaces/events/         interface-event.ts               (única; el mock la reutiliza)
components/events/         event-card.tsx (tarjeta grande exclusiva de /eventos; la mini-card del Home ya se define en feature-home),
                           evento-especial-hero.tsx, evento-especial-collage.tsx
mocks/events/              const-events.ts, const-evento-especial.ts
```

## Indicaciones de implementación

1. Tarjetas del listado según el prototipo: imagen lateral grande, tag en píldora, date/place en Lato; descripción recortada.
2. El evento especial debe quedar genérico respecto a su contenido: tomar título/fecha/fotos del mock (fase 1) sin hardcodearlos en los componentes.
3. La bandera `activeEvent` del nav (enlazando a `/evento-especial`) se maneja en la feature del shell (`feature-01-shell-navegacion.md`); aquí solo crear la página.
4. `next/image` para todas las fotos del collage; el grande con prioridad y `sizes` correctos.

## SEO (obligatorio)

**/eventos:**
- `title` = `Eventos MBN — Cartelera de Conciertos | MBN Ecuador`; description con keywords: eventos musicales Ecuador, conciertos MBN, festival Mis Bandas Nacionales; canonical `/eventos`.
- JSON-LD `ItemList` (opcional) + `Event` por ítem si el marcado se mantiene al día (`name`, `startDate` requiere fecha ISO — el mock usa texto “14 Nov 2026”, convertir con helper).

**/evento-especial:**
- `title` = `<título del evento> | MBN Ecuador`, description = `description` del evento; canonical `/evento-especial`.
- OG `type: "website"` con collage como imagen de tarjeta (primera foto). Un solo `<h1>` = título del evento.
- JSON-LD `Event` (name, startDate, location); con `offers` solo si la data provee entradas — no inventar datos.
