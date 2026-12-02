# Feature: Shell compartido — Layout, Navegación, Footer y Design System

> **Data:** configuración estática del prototipo (menú, redes, contacto) + assets copiados desde el prototipo.
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/__root.tsx`, `components/site/SiteNav.tsx`, `SiteFooter.tsx` y `src/styles.css` (tokens de diseño).
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

Estructura compartida por TODAS las páginas (feature transversal — implementarla primero):

1. **Root layout** (Next App Router): fuentes (Anton display, Manrope sans, Lato), favicon, metadatos globales, `<Toaster>` de `sonner` montado una vez aquí.
2. **SiteNav**: 3 franjas — roja superior (`#f51e45`, 28px), central blanca con logo centrado que escala en hover y cambia a blanco sólido al scroll >12px (`alwaysSolid` para páginas claras), inferior roja con menú horizontal (INICIO+dropdown, CATÁLOGO ARTISTAS+dropdown, BOOKING, MBN MEDIA+dropdown, MBN SHOWS+dropdown con evento especial dinámico, SERVICIOS, MBN AWARDS, CONTÁCTANOS). Menú hamburguesa en mobile (todo el menú en una lista vertical con grupos).
3. **SiteFooter** (`id="contacto"`): bloque superior con CTA “Registro de Artistas / Aplicar Ahora” → `/artistas/registro`; 4 columnas (MBN Ecuador, Artistas & Booking, MBN Media, Contacto & Redes con iconos sociales); franja de derechos.
4. **Design system tokens** (`app/globals.css`): observar del prototipo — fuentes display Anton / sans Manrope / Lato para headers; colores obsidian, surface-dark, offwhite, slate-ink, wine, crimson, gold, cobalt (`#f51e45` red/crimson, gold, etc.; el prototipo los usa vía clases Tailwind custom de `@theme`). Los valores oklch/RGB exactos están en `styles.css` del prototipo: copiarlos 1:1 a `@theme` de Tailwind 4 en este proyecto.

## Rutas Next.js

- `app/layout.tsx` → root layout (fonts via `next/font`: Anton, Manrope, Lato; favicon; `metadataBase`).

## Estructura de archivos

```
app/                          layout.tsx, globals.css
components/layout/            site-nav.tsx, site-footer.tsx
components/layout/            nav-menu-config.ts (items/subitems/dropdowns/SOCIALS)
consts/layout/                const-nav.ts (menú y submenús), const-socials.ts, const-contact.ts
mocks/brand/                  const-brand-logo.ts (ya definido en feature-home)
```

## Indicaciones de implementación

1. `const-nav.ts` refleja EXACTO el menú del prototipo (labels en mayúsculas, hrefs, external flags y `isSpecial` del evento). El bloque “evento especial activo” (`activeEvent = {label: "MBN FEST 2026", href: "/evento-especial", isSpecial: true}`) vive aquí como constante toggleable (`null` cuando no hay evento) — es contenido editable por el equipo, no datos API.
2. Nav behavior: scroll listener con `passive` y estado local; `alwaysSolid` prop para páginas claras (registro, servicios, eventos, news).
3. Dropdowns: hover en desktop (group-hover CSS), lista acordeón en mobile — replicar el prototipo; iconos con `react-icons` (librería obligatoria del proyecto, en lugar de `lucide-react`).
4. Fonts: cargar Anton + Manrope + Lato con `next/font/google` (exponer nombres de variable CSS: `--font-display`, `--font-sans`, `--font-lato`) y mapearlos en `@theme`; NO usar el Google Fonts `<link>` del prototipo.
5. `selection:bg-[#f51e45] selection:text-white` global según prototipo.
6. Sonner: montar `<Toaster>` en el root layout (posición/estilo según el dark-theme del sitio).
7. Los hrefs del nav/footer apuntan a las rutas DEFINIDAS POR EL PROYECTO (no las del prototipo si difieren): `/` , `/quienes-somos`, `/proyectos`, `/artistas/registro`, `/booking`, `/news`, `/eventos`, `/evento-especial`, `/servicios`, `/awards`, `/radio`. Verificar contra cada feature doc.

## SEO (obligatorio)

- `app/layout.tsx` define `metadataBase: new URL(SITE_URL)` (ver `feature-12-seo-global.md`) + `title.template` (ej. `%s | MBN Ecuador`) + `openGraph.siteName` + `icons`.
- `<html lang="es">` (el prototipo usa `lang="en"` por defecto — corregir a `es`).
- Footer: JSON-LD global de `Organization` (name, url, `sameAs` con las socials, `logo`, `contactPoint` con emails/teléfono) — una sola vez en el layout.
- El nav y el footer no llevan `<h1>` ni `<h2>` (la jerarquía de headings pertenece a cada página); los títulos de columnas del footer pueden ser `<h3>` o `<p>`.
