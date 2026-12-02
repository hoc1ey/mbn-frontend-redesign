# Feature: Servicios MBN

> **Fase 1 (de momento):** data ficticia clonada del prototipo en `mocks/servicios/`. Fase 2 documentada abajo con el endpoint real de producción.
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/servicios.tsx` (lista `servicesList` de `data.ts`).
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

Página clara (`bg-offwhite`, texto `slate-ink`) con cabecera editorial centrada (“Servicios MBN” con outline de texto) y lista paginada de tarjetas de servicios (4 por página en el prototipo; 5 servicios en el mock). Cada tarjeta: imagen, `subtitle` (etiqueta), `title`, `description` y CTA de **WhatsApp** (`whatsappMessage` prellenado por servicio, número constante del prototipo `593990000000` — confirmar el real con el equipo).

## Rutas Next.js

- `app/servicios/page.tsx` → `/servicios` (Server Component).

## Fase 1 — Mocks

Crear siguiendo el mismo patrón de `feature-02-home.md`:

```
mocks/
  servicios/
    interface-service.ts          (tipo del ítem: title, subtitle, description, image, whatsappMessage)
    const-services.ts             (los 5 ítems de servicesList con imágenes → /assets/*.jpg)
```

- Copiar las imágenes usadas (`book-1.jpg`, `event-1.jpg`, `news-2.jpg`, `banner-2.jpg`, `event-2.jpg`) a `public/assets/`.

## Fase 2 — Integración API

| Item | Valor |
|---|---|
| Action | `actions/servicios/action-get-servicios.ts` |
| Endpoint (producción) | `GET https://api.mbnecuador.com/api/servicios` (público) |
| Respuesta | Array `{id, nombre, foto (URL absoluta), descripcion, seo_descripcion, mensaje}` — un servicio por tarjeta; `mensaje` es el CTA |
| CTA | El mock usa WhatsApp por servicio; en la fase 2 usar `mensaje` como texto del CTA y el botón WhatsApp con mensaje genérico por servicio (confirmar si el CMS agregará link por servicio) |
| Paginación | La API devuelve el catálogo completo (sin paginar); el front pagina client-side (4 por página) o carga todo — decisión de diseño |
| Cache | `.cacheComponents` → cacheable, la lista cambia pocas veces al mes |

## Estructura de archivos

```
actions/servicios/        action-get-servicios.ts        (fase 2)
interfaces/servicios/     interface-service.ts           (única; el mock del paso 1 la reutiliza en vez de duplicar el tipo)
components/services/      service-card.tsx, cta-whatsapp.tsx (compartido con booking)
consts/booking/           const-whatsapp.ts              (número compartido, ya definido en feature-booking)
```

## Indicaciones de implementación

1. La interfaz del servicio se define UNA vez (`interfaces/servicios/interface-service.ts`); el mock implementa esa interfaz para que la fase 2 solo cambie la fuente de datos.
2. Layout: replicar el prototipo — cabecera con texto outlined (Lato), tarjetas grandes apiladas en grid 2×2 con hover elevación.
3. CTA WhatsApp con `react-icons` (WhatsApp) y `wa.me` + `whatsappMessage` prellenado (`encodeURIComponent`).
4. Estados: vacío (“No hay servicios activos”) si la API no devuelve datos.

## SEO (obligatorio)

- `title` = `Servicios MBN — Booking, Pauta Radial y Producción | MBN Ecuador`; `description` con keywords limpias: booking artistas, pauta radial Ecuador, producción de eventos, grabación y masterización, estrategia digital musical.
- Canonical = `/servicios`; `robots: index, follow`.
- Un solo `<h1>` = “Servicios MBN”; `title` de cada tarjeta en `<h2>`.
- JSON-LD `ItemList` con los servicios (nombre + URL de la página; no hay página de detalle por servicio) + `Service` opcional por ítem (`name`, `provider` = Organization MBN).
- `next/image` con `alt` descriptivo por servicio (los mocks ya tienen textos; completar los alt si faltan).
