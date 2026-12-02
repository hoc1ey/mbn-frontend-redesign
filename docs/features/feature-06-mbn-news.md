# Feature: MBN News (Noticias, detalle y comentarios)

> **API de producción:** `https://api.mbnecuador.com` (endpoints públicos, sin JWT).
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/news.index.tsx` y `news.$id.tsx`.
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

- **Listado** (`/news`, fondo claro `bg-[#fafafa]`): grid editorial de noticias con filtro por categoría y paginación (9 por página en el prototipo; la API entrega 6).
- **Detalle** (`/news/[slug]`): artículo completo con cabecera (foto fondo opcional), título display XL, autor, fecha, contenido multilineal, imagen secundaria si existe, navegación secuencial (noticia anterior / siguiente por slug) y **sección de comentarios en árbol** (hasta 3 niveles: comentario → respuesta → sub-respuesta) con formulario de comentario (nombre, correo, texto) que queda en estado `pendiente` modera el CMS.
- El estado 404 del detalle replica el layout del prototipo (“Nota no encontrada” claro con texto slate).

## Rutas Next.js

- `app/news/page.tsx` → listado
- `app/news/[slug]/page.tsx` → detalle (el endpoint acepta ID o slug; usar `slug` para la URL pública)

## Endpoints (públicos, GET)

| Action | Endpoint | Nota |
|---|---|---|
| `actions/news/action-get-listado.ts` | `GET /api/noticias?page&limit` | `{noticias: [{id, slug, foto, titulo, contenido_corto, fecha_publicacion}], pagination}`. El prototipo filtra por categoría — **la API pública no expone filtro de categoría**; si el filtro de categorías se requiere, derivarlo entre los items cargados o confirmar con backend el soporte (no inventar endpoints) |
| `actions/news/action-get-detalle.ts` | `GET /api/noticias/detalle/:identificador` | `{success, id, slug, autor, seo, url_foto, foto_secundaria, fecha_publicacion, titulo_publicacion, contenido, slug_noticia_anterior, slug_noticia_siguiente, comentarios: [nodos árbol con respuestas anidadas]}`. `foto_secundaria`, `slug_noticia_anterior/siguiente` pueden ser null |
| `actions/news/action-post-comentario.ts` | `POST /api/noticias/comentario` | JSON `{id_noticia, usuario, correo, comentario, parent_id}`. `parent_id: null` = comentario raíz; ID de comentario nivel 1 → nivel 2; nivel 2 → nivel 3 (máx); responder a nivel 3 → **400** “límite de profundidad”. Máx 1000 chars; XSS sanitizado por backend. Respuesta 201 `{message, com_id}` |

## Estructura de archivos

```
actions/news/               action-get-listado.ts, action-get-detalle.ts, action-post-comentario.ts
interfaces/news/            interface-noticia.ts, interface-comentario.ts
components/news/            news-card.tsx, comentario-hilo.tsx, comentario-form.tsx,
                            noticia-nav-prev-next.tsx
hooks/news/                 hook-use-comentarios.ts (estado local del hilo + submit)
consts/news/                const-limits.ts (1000 chars)
```

## Indicaciones de implementación

1. Detalle server-rendered por slug; los comentarios y el form son Client Components (interacción). Tras publicar un comentario: toast de `sonner` con el `message` del backend (“Aparecerá en la web tras ser aprobada”) y limpiar el form; **no** intentar reinsertar el comentario local (queda pendiente y no se renderiza público hasta aprobarse).
2. Render del árbol según `tipo_nodo` (`comentario`/`respuesta`) con indentación; sólo 3 niveles — ocultar el botón “Responder” en el nivel 3 (`puede_responder` del nodo o cálculo por profundidad).
3. Navegación prev/next: enlaces `Link` con los slugs vecinos (renderizado condicional si null) mostrados como tarjetas o botones según prototipo.
4. Contenido del artículo: el `contenido` del detalle llega como texto formateable; el prototipo lo divide en secciones — replicar la estructura visual con los propios bloques de párrafo del contenido.
5. Imágenes: `url_foto` es la principal; `foto_secundaria` (foto_fondo del CMS) se usa como banner de cabecera cuando no es null.

## SEO (obligatorio)

**Listado:**
- `title` = `MBN News — Noticias de Música Ecuatoriana | MBN Ecuador`; description con keywords: noticias música ecuatoriana, lanzamientos, industria musical; canonical a `/news` sin query; OG/Twitter según `feature-12-seo-global.md`.
- JSON-LD `Blog` o `ItemList` con los artículos de la página.

**Detalle (`generateMetadata`):**
- `title` = `<titulo_publicacion> | MBN News`; `description` = `seo` de la API (fallback `contenido` recortado ≤160); canonical `/news/<slug>`.
- `openGraph`: `type: "article"`, `publishedTime: fecha_publicacion`, `images: [url_foto]` (+foto_secundaria si existe), `authors: [autor]`. Twitter `summary_large_image` con la misma imagen.
- Un solo `<h1>` = `titulo_publicacion`; autor/fecha en texto plano o `<p>`, no headings extra.
- JSON-LD `NewsArticle`/`Article`: `headline`, `image`, `datePublished`, `author` (Person/Organization `autor`), `publisher` (Organization MBN Ecuador), `mainEntityOfPage` (canonical). `BreadcrumbList` Inicio → MBN News → título.
- El slug es la clave de la URL: los links prev/next y de tarjetas usan siempre `slug`, nunca ID.
