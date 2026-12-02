# Feature: Páginas institucionales (Quiénes Somos, Proyectos, Evento Especial opcional)

> **Data:** data ficticia clonada del prototipo en `mocks/` (proyectos y contenido institucional). El contenido de “Quiénes Somos” es estático desde el prototipo.
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/quienes-somos.tsx` y `proyectos.tsx`.
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

- **`/quienes-somos`** (oscuro): layout a dos columnas — logo oficial MBN grande en card con borde (sticky) a la izquierda, y a la derecha label dorado “Trayectoria & Cultura”, título display XL “Quienes Somos” y contenido histórico/institucional en prosa.
- **`/proyectos`** (oscuro): cabecera con título display y selector de pestañas (`cultural` / `social`); grid de tarjetas de proyectos (6 por página, con paginación) mostrando imagen, año/rango, lugar y descripción.

Ambas páginas enlazan desde el submenú INICIO del nav (ver `feature-01-shell-navegacion.md`).

## Rutas Next.js

- `app/quienes-somos/page.tsx`
- `app/proyectos/page.tsx`

## Fase 1 — Mocks

```
mocks/projects/
  interface-project.ts        (del tipo ProjectItem: id, title, category, year, location, description, image)
  const-cultural-projects.ts  (ítems de culturalProjects de data.ts, imágenes → /assets/*.jpg)
  const-social-projects.ts    (ítems de socialProjects)
```

- `quienes-somos` no requiere mock: su contenido es texto del prototipo que se lleva a los componentes (si el equipo pide luego gestionarlo desde el CMS, se define aparte).

## Fase 2 — Integración API

NO existe en la documentación de la API ningún endpoint público de proyectos ni de contenido institucional. No inventar endpoints; si en el futuro se gestiona desde el CMS, se actualizará esta feature.

## Estructura de archivos

```
components/about/         quienes-somos.tsx (sección), brand-logo-card.tsx
components/projects/      proyectos-tabs.tsx, proyecto-card.tsx
mocks/projects/           interface-project.ts, const-cultural-projects.ts, const-social-projects.ts
```

## Indicaciones de implementación

1. Logo card de “Quiénes Somos”: sticky (`top-28`) en desktop, apilado en mobile; usar el logo grande (`mbn-hero-logo.png`/logo original) copiado a `public/assets/`.
2. Tabs de proyectos: estado client-side (`useState`), reset de paginación al cambiar de tab, como el prototipo.
3. Paginar client-side (6/página) — sin URL query necesaria (página secundaria, no indexable por filtro).
4. Filtrar imágenes del contenido: usar `next/image` con tamaños coherentes.

## SEO (obligatorio)

**/quienes-somos:**
- `title` = `Quiénes Somos — Mis Bandas Nacionales | MBN Ecuador`; description con la historia/institución y keywords: Mis Bandas Nacionales, radio Ecuador, plataforma musical; canonical `/quienes-somos`.
- Un `<h1>` = “Quienes Somos”; JSON-LD `AboutPage` (opcional) + `BreadcrumbList`.

**/proyectos:**
- `title` = `Proyectos MBN — Cultura y Responsabilidad Social | MBN Ecuador`; canonical `/proyectos`.
- Un `<h1>` = “Proyectos”; JSON-LD `CollectionPage`/`ItemList` de los proyectos de la tab activa o de todos (estático es suficiente).
- `alt` de imágenes = `<título del proyecto> — <lugar>`.
