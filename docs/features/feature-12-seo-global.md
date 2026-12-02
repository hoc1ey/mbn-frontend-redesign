# Feature: SEO global (transversal a todas las páginas)

> Los lineamientos SEO base están en `AGENTS.md` (canonical, metadatos, un `<h1>`, OG/Twitter). Esta feature define los detalles de implementación global que cada feature hereda. Revisar el checklist de ESTE archivo al cerrar cualquier página.

---

## Constantes de site

```
consts/site/
  const-site.ts        SITE_URL = "https://www.mbnecuador.com"   ← CONFIRMAR dominio real con el equipo
  const-api.ts         API_BASE_URL = "https://api.mbnecuador.com"  ← fuente: docs/DOCUMENTACION_API_COMPLETA.md §header
```

- **Base URL de API de producción: `https://api.mbnecuador.com`** (desarrollo: `http://localhost:3000`; NO hardcodear — siempre desde `const-api.ts` o env `NEXT_PUBLIC_API_URL`).
- `metadataBase: new URL(SITE_URL)` en `app/layout.tsx` para que todos los canonical/OG se resuelvan absolutos.

## Checklist global por página (obligatorio)

1. **URL canónica** en TODAS las rutas (`alternates: { canonical: "..." }`), sin query de paginación/filtros.
2. **title + description** únicos por página; keywords “en la medida de lo posible” (campo `keywords` de la Metadata API de Next) — español, orientado a búsqueda de música ecuatoriana.
3. **Un solo `<h1>` por página**; jerarquía `<h2>`/`<h3>` coherente; nav/footer sin headings de página (ver `feature-01-shell-navegacion.md`).
4. **OG + Twitter Card** en todas las páginas con imagen de calidad (`summary_large_image` cuando hay foto destacada).
5. **`next/image`** siempre, con `alt` descriptivo en español (nunca alt vacío salvo decorativa; si es decorativa evaluar si debe ser imagen o fondo CSS).
6. **HTML semántico SSR**: el contenido clave se renderiza en servidor; los Client Components solo para interacción (players, forms, filters).
7. `lang="es"` en el `<html>` del layout.

## JSON-LD por tipo de página

| Página | Schema |
|---|---|
| Globales (layout) | `Organization` (name MBN Ecuador, url, logo, sameAs) + `WebSite` |
| Home | + `Organization`/`WebSite` consolidados |
| Detalle artista | `MusicGroup` (+`MusicRecording` del sencillo), `BreadcrumbList` |
| Detalle booking | `MusicGroup` + `BreadcrumbList` |
| Detalle noticia | `NewsArticle` (headline, image, datePublished, author, publisher), `BreadcrumbList` |
| /news (listado) | `Blog`/`ItemList` |
| Listados de catálogo | `ItemList` |
| /eventos, /evento-especial | `Event` (name, startDate — convertir la fecha texto a ISO con helper) |
| /awards/[anio] | `Event` + `ItemList` de ganadores |
| /servicios | `ItemList` (+ `Service` opcional) |
| /quienes-somos | `AboutPage` |
| Formularios (registro) | `WebPage` + `BreadcrumbList` |

Implementación: componente helper `components/seo/json-ld.tsx` que recibe el objeto y renderiza `<script type="application/ld+json" dangerouslySetInnerHTML>` — un solo lugar para el patrón.

## Archivos técnicos SEO (Next)

- `app/robots.ts` → robots.txt (permite todo, disallow de `/api` del front si existiera; referencia al sitemap).
- `app/sitemap.ts` → rutas estáticas (`/`, `/booking`, `/news`, `/eventos`, `/awards`, `/servicios`, `/radio`, `/artistas/registro`, `/quienes-somos`, `/proyectos`, `/evento-especial`) + dinámicas cuando la API esté lista (slugs de lanzamientos, noticias, awards). Con `metadataBase` las URLs salen absolutas.
- Verificar los destinos reales que registra el CMS de redirecciones (`GET /api/redirecciones/admin`) y usarlos como fuente de verdad para los nombres de rutas.

## Redirecciones SEO (migración WordPress)

El backend expone un módulo de redirecciones 301/302 pensado para el middleware de Next (ver §16 de la documentación de la API):

- **Resolver:** `GET https://api.mbnecuador.com/api/redirecciones/resolver?path=<ruta-relativa>` → `{success, match, destino, status}`; 404 (JSON `{success:false}`) cuando no hay regla. Las rutas antiguas de WordPress llevan trailing slash (ej. `/artistas/black-sun-nusta-picuasi/`).
- **Implementación recomendada:** `middleware.ts` en la raíz del proyecto. Lógica:
  1. Normalizar el path (decodificar URL, asegurar trailing slash para la consulta al resolver).
  2. Si `match=true` → `NextResponse.redirect(new URL(destino, request.url), status)` (301/302 desde el CMS).
  3. Si no hay match → continuar con el request normal.
- **Cuidados:**
  - El resolver NO requiere JWT y está sujeto al rate limit global (1000 req/15min por IP): cachear resoluciones (matcher lo más estrecho posible, solo rutas HTML, no assets/`_next`/favicon) y considerar un cache CDN/memoria local con TTL corto.
  - Nunca redirigir en bucle: si el `destino` vuelve a caer en una ruta antigua con regla, cortar tras un salto (máx 1 redirect).
  - Crear/gestionar reglas por el panel (endpoints `/api/redirecciones/admin`, requieren JWT del panel — NO es tarea del frontend en runtime).
  - Rutas nuevas del sitio deben coincidir con `ruta_nueva`/`destino` — mantener nombres de rutas estables desde el día 1.

## Imágenes remotas de la API

- Los URLs de media del backend son absolutos (`https://api.mbnecuador.com/MBN/...`). En fase 2 configurar en `next.config.ts`:

```ts
images: {
  remotePatterns: [{ protocol: "https", hostname: "api.mbnecuador.com", pathname: "/MBN/**" }],
}
```

- `alt` descriptivo por entidad (nombre del artista/noticia/evento); nunca vacío.

## Empaquetado de la verificación

Al cerrar cualquier página, verificar (lighthouse/console):
1. Canonical y title/description únicos correctos.
2. Un solo `<h1>`; OG/Twitter renderizados (inspección del HTML de SSR, no del client).
3. Validar JSON-LD con el validador de resultados enriquecidos.
4. sitemap/robots accesibles; middleware de redirecciones probado con una ruta WordPress antigua.
