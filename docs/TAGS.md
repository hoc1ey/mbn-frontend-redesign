# Tags de caché y revalidación

Este documento describe el caché permanente de las lecturas del sitio, las tags
registradas por cada action y cómo invalidarlas desde el CRM externo (o desde
cualquier sistema) mediante `POST /api/revalidate`.

## 1. Cómo funciona

- Todas las lecturas pasan por `actions/<dominio>/action-*.ts`.
- Cada lectura usa `"use cache"` + `cacheLife("max")` (caché permanente, sin
  expiración por tiempo) y registra una o más tags con `cacheTag(...)`.
- Las tags viven en `consts/api/const-cache-tags.ts`. No inventes tags fuera de
  ese registro: el webhook rechaza las desconocidas.
- La invalidación se hace por tag, no por ruta: una misma tag puede alimentar
  varias páginas y un mismo endpoint puede registrar varias tags.
- Las mutaciones (`"use server"`) invalidan con `updateTag(...)` después de
  escribir; no necesitan pasar por el webhook.

Archivos clave:

| Archivo | Rol |
| --- | --- |
| `consts/api/const-cache-tags.ts` | Registro de tags, aliases, prefijos de detalle y helpers |
| `actions/**/action-*.ts` | Registran las tags con `cacheTag(...)` |
| `app/api/revalidate/route.ts` | Webhook de revalidación |

## 2. Endpoint de revalidación

| Método | URL | Uso |
| --- | --- | --- |
| `POST` | `https://www.mbnecuador.com/api/revalidate` | Revalidar tags enviando JSON |
| `GET` | `https://www.mbnecuador.com/api/revalidate?tags=a,b` | Revalidar por query string |

- En local, reemplaza el dominio por `http://localhost:3000`.
- Sin tags, `GET` devuelve el registro completo de tags, aliases y prefijos
  (útil para diagnóstico). `POST` sin tags responde `400`.
- `GET` también acepta `?tag=` repetido.

## 3. Autenticación

El secreto es la variable de entorno `REVALIDATION_SECRET` (solo servidor,
definida en `.env` y documentada en `.env.example`). Nunca la expongas en el
cliente ni en variables `NEXT_PUBLIC_*`.

Se acepta en cualquiera de estas formas:

| Ubicación | Formato | Recomendado |
| --- | --- | --- |
| Header | `x-revalidate-secret: <secreto>` | Sí |
| Header | `Authorization: Bearer <secreto>` | Alternativa |
| Body JSON | `{ "secret": "<secreto>", "tag": "..." }` | Compatibilidad |

La comparación se hace en tiempo constante. Si `REVALIDATION_SECRET` no está
configurada, el endpoint responde `500`; si el secreto no coincide, `401`.

## 4. Formato de envío

`POST` con `Content-Type: application/json`. Todas estas variantes son válidas:

```json
{ "tags": ["noticias", "lanzamientos"] }
```

```json
{ "tag": "noticias" }
```

```json
{ "tags": "noticias,lanzamientos" }
```

```json
{ "tags": ["noticias", ["awards"]], "tag": "radio" }
```

```json
{ "secret": "<secreto>", "tag": "noticias" }
```

Reglas:

- `tags` y `tag` se combinan si vienen juntos.
- Los strings con comas se separan; los arrays anidados se aplanan.
- Máximo **100 tags** por solicitud y **256 caracteres** por tag.
- Se eliminan duplicados y espacios.
- Los aliases se normalizan a su tag canónica (ver sección 8).
- Solo se aceptan tags del registro o detalles con prefijo válido. Si ninguna
  tag es válida, la solicitud falla con `400`.

`GET` equivalente:

```http
GET /api/revalidate?tags=noticias,lanzamientos
x-revalidate-secret: <secreto>
```

## 5. Formato de respuestas

### 200 — revalidado

```json
{
  "revalidated": true,
  "tags": ["noticias"],
  "unknown_tags": [],
  "now": 1766000000000
}
```

Si se enviaron tags válidas junto a desconocidas, responde `200`, revalida las
válidas y lista las demás en `unknown_tags`.

### 200 — registro de tags (`GET` sin tags)

```json
{
  "revalidated": false,
  "message": "Send tags via POST JSON { tags: [...] } or GET ?tags=a,b. Use the x-revalidate-secret header (or Authorization: Bearer).",
  "tags": ["inicio", "inicio:menu-evento", "..."],
  "aliases": { "home": "inicio", "...": "..." },
  "detail_prefixes": ["lanzamiento:", "booking:", "noticia:", "award:"],
  "now": 1766000000000
}
```

### 400 — JSON inválido

```json
{ "error": "Invalid JSON body. Expected { \"tags\": [\"...\"] }." }
```

### 400 — ninguna tag válida

```json
{
  "error": "No valid cache tags were provided.",
  "unknown_tags": ["tag-inventada"],
  "valid_tags": ["inicio", "..."],
  "detail_prefixes": ["lanzamiento:", "booking:", "noticia:", "award:"],
  "now": 1766000000000
}
```

### 401 — secreto inválido o ausente

```json
{ "error": "Invalid or missing revalidation secret." }
```

### 500 — secreto no configurado en el servidor

```json
{ "error": "REVALIDATION_SECRET is not configured on the server." }
```

## 6. Comportamiento de la revalidación

- El webhook llama `revalidateTag(tag, { expire: 0 })`: no se sirve contenido
  viejo; la siguiente visita a una página que use la tag espera la
  revalidación y muestra el dato nuevo.
- La revalidación se dispara con la **siguiente visita** a una página que use
  la tag, no en el instante del `POST`.
- Las tags son **case-sensitive** y exactas. Enviar un prefijo
  (`lanzamiento:`) no invalida todos los detalles; hay que enviar cada tag
  completa.
- Enviar la tag de entidad (`lanzamientos`, `booking`, `noticias`, `awards`)
  sí invalida todos sus detalles, porque cada detalle también registra la tag
  de entidad.

## 7. Tags por acción

Columnas:

- **Action**: archivo en `actions/`.
- **Endpoint backend**: lo que consume la action.
- **Tags registradas**: todas las tags del caché de esa lectura.
- **Tag a enviar**: la más específica para invalidar solo ese bloque.

### Home (`/`)

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetBanners` | `GET /api/inicio/banners` | `inicio`, `inicio:banners` | `inicio:banners` |
| `actionGetBookingPopular` | `GET /api/inicio/booking-popular` | `inicio`, `inicio:booking-popular`, `booking` | `inicio:booking-popular` |
| `actionGetCartelera` | `GET /api/inicio/cartelera-recomendados` | `inicio`, `inicio:cartelera-recomendados`, `eventos` | `inicio:cartelera-recomendados` |
| `actionGetEventoEspecialCard` | `GET /api/inicio/evento-especial` | `inicio`, `inicio:evento-especial`, `evento-especial` | `inicio:evento-especial` |
| `actionGetLogosMarca` | `GET /api/inicio/logos-marca` | `inicio`, `inicio:logos-marca` | `inicio:logos-marca` |
| `actionGetMediosMbn` | `GET /api/inicio/medios-mbn` | `inicio`, `inicio:medios-mbn`, `radio`, `evento-especial` | `inicio:medios-mbn` |
| `actionGetMenuEvento` | `GET /api/inicio/menu-evento` | `inicio`, `inicio:menu-evento`, `evento-especial` | `inicio:menu-evento` |
| `actionGetPatrocinadores` | `GET /api/inicio/patrocinadores` | `inicio`, `inicio:patrocinadores` | `inicio:patrocinadores` |
| `actionGetUltimasNoticias` | `GET /api/inicio/ultimas-noticias` | `inicio`, `inicio:ultimas-noticias`, `noticias`, `noticias:listado` | `inicio:ultimas-noticias` |
| `actionGetUltimosLanzamientos` | `GET /api/inicio/ultimos-lanzamientos` | `inicio`, `inicio:ultimos-lanzamientos`, `lanzamientos` | `inicio:ultimos-lanzamientos` |

### Artistas / lanzamientos (`/artistas-nacionales`, `/artistas-internacionales`)

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetListado` | `GET /api/lanzamientos/nacionales`, `GET /api/lanzamientos/internacionales` | `lanzamientos` + `lanzamientos:nacionales` y/o `lanzamientos:internacionales` según el filtro `tipo` | `lanzamientos:nacionales`, `lanzamientos:internacionales` o `lanzamientos` |
| `actionGetAnios` | mismos endpoints (recorre páginas para extraer años) | `lanzamientos`, `lanzamientos:nacionales`, `lanzamientos:internacionales` | `lanzamientos` |
| `actionGetDetalle` | `GET /api/lanzamientos/detalle/:identificador` | `lanzamientos`, `lanzamientos:nacionales` o `lanzamientos:internacionales`, `lanzamiento:<identificador>`, `lanzamiento:<slug>`, `lanzamiento:<id>` | `lanzamiento:<slug>` (o `<id>`) para uno solo; `lanzamientos` para todos |

### Booking (`/booking`)

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetListado` | `GET /api/booking` | `booking`, `booking:listado` | `booking:listado` |
| `actionGetGeneros` | `GET /api/booking/generos` | `booking`, `booking:generos` | `booking:generos` |
| `actionGetDetalle` | `GET /api/booking/detalle/:identificador` | `booking`, `booking:<identificador>`, `booking:listado`, `booking:<slug>`, `booking:<id>` | `booking:<slug>` (o `<id>`) para uno solo; `booking` para todos |

### News (`/news`, `/news/[slug]`)

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetListado` | `GET /api/noticias` | `noticias`, `noticias:listado` | `noticias:listado` |
| `actionGetDetalle` | `GET /api/noticias/detalle/:identificador` | `noticias`, `noticias:comentarios`, `noticia:<identificador>`, `noticia:<slug>`, `noticia:<id>` | `noticia:<slug>` (o `<id>`) para una sola; `noticias` para todas |
| `actionPostComentario` | `POST /api/noticias/comentario` | invalida `noticias`, `noticias:comentarios` y `noticia:<id_noticia>` con `updateTag` | No requiere webhook |

### MBN Awards (`/awards`, `/awards/[anio]`)

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetAnios` | `GET /api/mbn-awards/anios` (fallback `GET /api/inicio/premios-anios`) | `awards`, `awards:anios`, `inicio:premios-anios` | `awards:anios` |
| `actionGetGaleriaTodos` | `GET /api/mbn-awards/todos` | `awards`, `awards:galeria` | `awards:galeria` |
| `actionGetDetalle` | `GET /api/mbn-awards/detalle/:identificador` (año o `awa_id`) | `awards`, `awards:galeria`, `award:<identificador>`, `award:<anio>`, `award:<id>` | `award:<anio>` (o `<id>`) para una gala; `awards` para todas |

> Nota: los detalles de galería también registran `awards:galeria`, por lo que
> enviar `awards:galeria` invalida el collage del hub **y** todos los detalles.
> Para una sola gala, envía `award:<anio>` o `award:<id>`.

### Eventos y evento especial (`/eventos`, `/evento-especial`)

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetEventos` | `GET /api/eventos` | `eventos` | `eventos` |
| `actionGetEventoEspecial` | `GET /api/evento-especial` | `inicio`, `evento-especial` | `evento-especial` |

### Otras páginas

| Action | Endpoint backend | Tags registradas | Tag a enviar |
| --- | --- | --- | --- |
| `actionGetRadio` | `GET /api/mbn-radio` | `radio` | `radio` |
| `actionGetServicios` | `GET /api/servicios` | `servicios` | `servicios` |
| `actionGetListado` (proyectos) | `GET /api/proyectos` | `proyectos` | `proyectos` |
| `actionGetQuienesSomos` | `GET /api/quienes-somos` | `quienes-somos` | `quienes-somos` |

## 8. Tags de entidad y alcance

| Tag | Qué invalida |
| --- | --- |
| `inicio` | Todas las secciones del home y la página `/evento-especial` |
| `lanzamientos` | Listados, años y detalles de artistas; bloque de últimos lanzamientos |
| `lanzamientos:nacionales` | Listado, años y detalles de artistas nacionales |
| `lanzamientos:internacionales` | Listado, años y detalles de artistas internacionales |
| `booking` | Listado, géneros, detalles y bloque popular del home |
| `noticias` | Listado, detalles y bloque de últimas noticias |
| `awards` | Años, collage del hub y detalles de galas |
| `eventos` | Listado de eventos y cartelera del home |
| `evento-especial` | Página, card, menú y card de medios del home |
| `radio` | Página de radio y card de medios del home |
| `servicios` | Página de servicios |
| `proyectos` | Página de proyectos |
| `quienes-somos` | Página quiénes somos |

## 9. Tags de detalle (dinámicas)

Se construyen con los helpers `cacheTagLanzamiento`, `cacheTagBooking`,
`cacheTagNoticia` y `cacheTagAward`.

| Prefijo | Ejemplo | Invalida |
| --- | --- | --- |
| `lanzamiento:` | `lanzamiento:mi-single` | Detalle de ese lanzamiento (por slug, id o identificador) |
| `booking:` | `booking:mi-artista` | Detalle de ese artista de booking |
| `noticia:` | `noticia:mi-nota` | Detalle de esa noticia y sus comentarios |
| `award:` | `award:2025` | Detalle de esa gala (año o `awa_id`) |

Cada detalle registra su tag por identificador de URL **y** por `slug` e `id`,
así que cualquiera de las tres formas funciona.

## 10. Aliases aceptados

El webhook normaliza estos nombres antes de validar:

| Alias | Tag canónica |
| --- | --- |
| `home` | `inicio` |
| `artistas` | `lanzamientos` |
| `news` | `noticias` |
| `comentarios` | `noticias:comentarios` |
| `premios` | `awards` |
| `media` | `inicio:medios-mbn` |
| `evento` | `eventos` |
| `shows` | `eventos` |
| `mbn-awards` | `awards` |
| `mbn-radio` | `radio` |
| `mbn-news` | `noticias` |

## 11. Ejemplos

### cURL con header (recomendado)

```bash
curl -X POST https://www.mbnecuador.com/api/revalidate \
  -H "Content-Type: application/json" \
  -H "x-revalidate-secret: $REVALIDATION_SECRET" \
  -d '{"tags":["noticias","lanzamientos"]}'
```

### cURL con el secreto en el body (formato del CRM)

```bash
curl -X POST https://www.mbnecuador.com/api/revalidate \
  -H "Content-Type: application/json" \
  -d '{"secret":"'"$REVALIDATION_SECRET"'","tag":"noticias"}'
```

### cURL con Bearer

```bash
curl -X POST https://www.mbnecuador.com/api/revalidate \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $REVALIDATION_SECRET" \
  -d '{"tag":"awards:galeria"}'
```

### GET

```bash
curl "https://www.mbnecuador.com/api/revalidate?tags=eventos,evento-especial" \
  -H "x-revalidate-secret: $REVALIDATION_SECRET"
```

### JavaScript

```ts
await fetch("https://www.mbnecuador.com/api/revalidate", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-revalidate-secret": process.env.REVALIDATION_SECRET!,
  },
  body: JSON.stringify({ tags: ["noticias"] }),
});
```

## 12. Buenas prácticas

1. Envía la tag **más específica** que corresponda al cambio. Por ejemplo, si
   cambió una noticia, `noticia:<slug>`; si cambió el listado, `noticias`.
2. Si el cambio afecta varias secciones, envía todas las tags en una sola
   solicitud (máximo 100) en lugar de varias llamadas.
3. No envíes `inicio` para cualquier cambio: invalida el home completo y la
   página de evento especial.
4. No llames al webhook en bucle ni lo uses como polling; el límite global de la
   API es 3000 req/15 min por IP.
5. Al agregar una nueva action con caché:
   - Registra la tag en `consts/api/const-cache-tags.ts`.
   - Úsala con `cacheTag(...)` dentro de la función `"use cache"`.
   - Agrégala a la tabla de este documento.
   - Si es una tag de detalle nueva, agrega su prefijo a
     `CACHE_TAG_DETAIL_PREFIXES`.
