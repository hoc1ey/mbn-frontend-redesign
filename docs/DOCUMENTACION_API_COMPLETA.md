# 📡 Documentación Completa de la API — MBN Ecuador

> **Última actualización:** 2026-11-20 · refleja el estado del repositorio tras el pull `aef8bbc..69a8322` (9 commits).
> Se eliminó el módulo de Redirecciones SEO y se agregaron los módulos de Proyectos, MBN Radio, Evento Especial, Logos de Marca y Quiénes Somos; MBN Awards y Lanzamientos fueron rediseñados.

---

## 📋 Tabla de Contenidos

### CMS / Administración (requieren JWT)
1. [Autenticación](#1-autenticación)
2. [CMS — Listados genéricos](#2-cms--listados-genéricos)
3. [CMS — Cambios de estado](#3-cms--cambios-de-estado)
4. [CMS — Artistas](#4-cms--artistas)
5. [CMS — Booking](#5-cms--booking)
6. [CMS — Noticias](#6-cms--noticias)
7. [CMS — Comentarios](#7-cms--comentarios)
8. [CMS — Servicios](#8-cms--servicios)
9. [CMS — Eventos](#9-cms--eventos)
10. [CMS — Cartelera de Recomendados](#10-cms--cartelera-de-recomendados)
11. [CMS — Patrocinadores](#11-cms--patrocinadores)
12. [CMS — MBN Awards](#12-cms--mbn-awards)
13. [CMS — Registro de Radios](#13-cms--registro-de-radios)
14. [CMS — Banners](#14-cms--banners)
15. [CMS — Video Destacado (MBN TV)](#15-cms--video-destacado-mbn-tv)
16. [CMS — Proyectos](#16-cms--proyectos)
17. [CMS — MBN Radio](#17-cms--mbn-radio)
18. [CMS — Evento Especial](#18-cms--evento-especial)
19. [CMS — Logos de Marca](#19-cms--logos-de-marca)
20. [CMS — Quiénes Somos](#20-cms--quiénes-somos)

### API Pública
21. [Formularios Públicos](#21-formularios-públicos)
22. [Inicio / Home](#22-inicio--home)
23. [Lanzamientos](#23-lanzamientos)
24. [Booking Público](#24-booking-público)
25. [MBN News (Noticias)](#25-mbn-news-noticias)
26. [Servicios](#26-servicios)
27. [Eventos](#27-eventos)
28. [MBN Awards](#28-mbn-awards)
29. [Evento Especial](#29-evento-especial)
30. [MBN Radio](#30-mbn-radio)
31. [Proyectos](#31-proyectos)
32. [Quiénes Somos](#32-quiénes-somos)

### Anexos
- [Recursos Estáticos](#recursos-estáticos)
- [Documentación Interactiva (Swagger UI)](#documentación-interactiva-swagger-ui)
- [Resumen Rápido de Endpoints](#resumen-rápido-de-endpoints)
- [Cambios de esta Versión](#cambios-de-esta-versión)

---

## Información General

| Item | Valor |
|------|-------|
| **Base URL** | `http://localhost:3000` |
| **Prefijo API** | `/api` |
| **Formato** | JSON UTF-8 |
| **Autenticación** | `Authorization: Bearer <JWT>` (HS256, expira en 12 h) |
| **Documentación interactiva** | `GET /docs` |
| **Archivos estáticos** | `GET /MBN/...` |

### Rate Limiting

| Ámbito | Límite |
|--------|--------|
| Global (`/api/*`) | 3000 peticiones / 15 min por IP |
| Login (`POST /api/auth/login`) | 20 peticiones / 15 min por IP |

Al exceder el límite se responde `429` con código `RATE_LIMIT_EXCEEDED` o `TOO_MANY_LOGIN_ATTEMPTS`.

### CORS

Orígenes permitidos: `http://localhost:3000`, `http://localhost:3001`, `http://localhost:5173`.
Un origen no permitido responde `403` con código `CORS_BLOCKED`.

### Límites de Carga

| Tipo | Límite | Formatos |
|------|--------|----------|
| Cuerpo JSON | 5 MB | `application/json` |
| Imagen | 5 MB | `.webp`, `.jpg`, `.jpeg`, `.png` |
| Audio | 15 MB | `.mp3` (solo MP3) |
| Collage MBN Awards | 1 a 4 fotos | imágenes |
| Collage Evento Especial | 1 a 5 fotos | imágenes |

### Autenticación

Todas las rutas bajo `/api/admin/*` requieren JWT. El token se obtiene en `POST /api/auth/login`.

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

| Caso | Código | Respuesta |
|------|--------|-----------|
| Token ausente | `401` | `{ "error": "Acceso denegado. No se proporcionó un token de autenticación." }` |
| Formato no Bearer | `401` | `{ "error": "Formato de token inválido. Debe ser de tipo Bearer." }` |
| Token inválido, alterado o expirado | `403` | `{ "error": "Token inválido, alterado o expirado. Inicie sesión nuevamente." }` |

### Formato Estandarizado de Errores

```json
{
  "error": "Descripción legible del error",
  "code": "CODIGO_INTERNO"
}
```

| Código | HTTP | Descripción |
|--------|------|-------------|
| `ENDPOINT_NOT_FOUND` | 404 | Ruta inexistente |
| `RATE_LIMIT_EXCEEDED` | 429 | Límite global excedido |
| `TOO_MANY_LOGIN_ATTEMPTS` | 429 | Límite de login excedido |
| `CORS_BLOCKED` | 403 | Origen no permitido |
| `INVALID_JSON` | 400 | JSON malformado |
| `UNSUPPORTED_MEDIA_TYPE` | 400 | Content-Type no soportado |
| `UPLOAD_ERROR` | 400 | Error de Multer |
| `INVALID_FILE_COUNT` | 400 | Cantidad de archivos fuera de rango |
| `FILE_TOO_LARGE` | 413 | Archivo excede el límite |
| `INTERNAL_SERVER_ERROR` | 500 | Error interno |

### Convenciones

- En endpoints de detalle, `:identificador` acepta el **slug** o el **ID numérico**.
- Los slugs son únicos y se generan automáticamente; en `artistas`, `booking`, `noticias` y `evento-especial` se puede enviar `slug` manual en el `PUT`.
- Los nombres de archivo se generan de forma semántica con sufijo único de 5 dígitos (ej. `foto_principal_00042.webp`).
- Los campos booleanos de formularios aceptan `1`, `0`, `true`, `false`, `"1"`, `"0"`.
- Los campos `json` (`redes`, `fotos`, `collage_fotos`) se envían como string JSON en `multipart/form-data`.
- Las respuestas de subida del CMS devuelven rutas relativas (`/MBN/...`); los endpoints públicos las convierten en URLs absolutas usando `MEDIA_URL` (o `http://localhost:3000` por defecto). Los ejemplos de esta guía muestran URLs absolutas para facilitar su lectura.

---

# 🔒 CMS / Administración

## 1. Autenticación

### `POST /api/auth/login`

Inicia sesión y devuelve un JWT válido por 12 horas.

**Auth:** ❌ Pública

**Body (JSON):**

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `usuario` | string | Sí | Usuario administrador |
| `password` | string | Sí | Contraseña en texto plano |

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Bienvenido al sistema administrativo, Administrador MBN.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Login correcto, incluye JWT |
| `400` | Faltan `usuario` o `password` |
| `401` | Credenciales inválidas o usuario inactivo (mensaje genérico) |
| `429` | Demasiados intentos de login |
| `500` | `JWT_SECRET` no configurado o error interno |

---

## 2. CMS — Listados genéricos

### `GET /api/admin/:tabla`

Lista todos los registros de una entidad, ordenados por ID descendente.

**Auth:** 🔒

**Path Parameter:** `tabla` — una de las 15 tablas permitidas:

`artistas`, `booking`, `noticias`, `comentarios`, `patrocinadores`, `servicios`, `eventos`, `mbn_awards`, `registro_radios`, `cartelera_recomendados`, `banners`, `proyectos`, `mbn_radio`, `evento_especial`, `logos_marca`.

**Query Parameters:**

| Param | Tipo | Descripción |
|-------|------|-------------|
| `estado` | string | Filtro opcional por estado (validado contra los estados permitidos de la tabla) |

**Respuesta 200:**
```json
{
  "success": true,
  "total_records": 12,
  "entity": "proyectos",
  "data": [
    {
      "pro_id": 12,
      "categoria": "cultural",
      "titulo": "Festival de Arte Urbano",
      "ubicacion": "Guayaquil",
      "fecha": "Octubre 2026",
      "descripcion": "Descripción completa...",
      "descripcion_corta": "Descripción breve...",
      "foto": "http://localhost:3000/MBN/Proyectos/12/foto_00012.webp",
      "estado": "activo",
      "fecha_creacion": "2026-11-20 10:00:00",
      "fecha_actualizacion": "2026-11-20 10:00:00"
    }
  ]
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Listado con total y entidad |
| `400` | Tabla o estado no permitido |
| `401` / `403` | Token ausente / inválido |
| `500` | Error interno |

> Nota: `mbn_awards_ganadores` ya no existe; MBN Awards ahora maneja fotos por año (ver §12).

---

## 3. CMS — Cambios de estado

### `PUT /api/admin/artistas/estado/:id`

Cambia el estado de un artista y permite editar su descripción corta.

**Auth:** 🔒

**Path Parameter:** `id` — `att_id`

**Body (JSON):**

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `estado` | string | Sí | `pendiente`, `aprobado`, `rechazado`, `inactivo` |
| `descripcion_corta` | string | Condicional | Obligatoria si `estado = aprobado`; máx. 120 caracteres |

**Respuesta 200:**
```json
{
  "success": true,
  "message": "El artista con ID #15 ha sido modificado con éxito. Estado actual: APROBADO."
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Estado actualizado |
| `400` | Estado inválido o falta `descripcion_corta` al aprobar |
| `404` | Artista no encontrado |
| `500` | Error interno |

---

### `PUT /api/admin/:tabla/estado/:id`

Activa o desactiva un registro de cualquiera de las 14 tablas permitidas:

`booking`, `noticias`, `comentarios`, `patrocinadores`, `servicios`, `eventos`, `mbn_awards`, `registro_radios`, `cartelera_recomendados`, `banners`, `proyectos`, `mbn_radio`, `evento_especial`, `logos_marca`.

Los estados válidos dependen de la tabla: moderación (`pendiente`, `aprobado`, `rechazado`, `inactivo`) para `comentarios` y `registro_radios`; visibilidad (`activo`, `inactivo`) para el resto. `artistas` tiene su propio endpoint especializado.

**Auth:** 🔒

**Body (JSON):**

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nuevoEstado` | string | Sí | Estado destino |

**Regla especial:** al activar un `evento_especial`, todos los demás eventos especiales se desactivan automáticamente (solo puede haber uno activo).

**Respuesta 200:**
```json
{
  "success": true,
  "message": "El estado del registro con ID 9 en la tabla 'proyectos' se actualizó exitosamente a 'activo'."
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Estado actualizado |
| `400` | Tabla o estado no permitido |
| `404` | Registro no encontrado |
| `500` | Error interno |

---

## 4. CMS — Artistas

### `POST /api/admin/artistas`

Registra un artista desde el CMS (sin cola de aprobación).

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `categoria` | string | Sí | `nacional` o `internacional` |
| `nombre` | string | Sí | Nombre artístico |
| `pais` | string | Sí | País de origen |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres (obligatoria siempre en POST) |
| `cancion` | string | Sí | Nombre del tema |
| `genero` | string | Sí | Género musical |
| `telefono` | string | Sí | Teléfono de contacto |
| `correo` | string | Sí | Correo de contacto |
| `foto` | file | Sí | Imagen (máx. 5 MB) |
| `audio` | file | Sí | Audio MP3 (máx. 15 MB) |
| `anio_inicio` | int | No | Si se omite, se usa el año actual |
| `biografia` | string | No | Texto libre |
| `fecha_estreno` | string | No | Texto libre |
| `redes` | JSON string | No | Redes sociales |
| `estado` | string | No | Default `aprobado` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Artista registrado correctamente.",
  "att_id": 15,
  "slug": "nombre-artistico",
  "estado": "aprobado",
  "anio_inicio": 2026,
  "url_foto_guardada": "http://localhost:3000/MBN/Artistas/Nacional/15/foto_00015.webp",
  "url_audio_guardado": "http://localhost:3000/MBN/Artistas/Nacional/15/audio_00015.mp3"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Artista creado |
| `400` | Campos faltantes, formato inválido o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/artistas/:id`

Actualiza un artista. Todos los campos son opcionales; si se cambia `categoria` o `nombre`, los archivos se reubican/renombran.

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `categoria`, `nombre`, `pais`, `biografia`, `descripcion_corta`, `cancion`, `genero`, `fecha_estreno`, `telefono`, `correo`, `anio_inicio`, `redes`, `estado`, `slug` | varios | Opcionales |
| `foto`, `audio` | file | Reemplazan los actuales |

**Regla:** si `estado = aprobado`, `descripcion_corta` es obligatoria (máx. 120).

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Artista actualizado correctamente.",
  "slug": "nombre-artistico",
  "urls": {
    "foto": "http://localhost:3000/MBN/Artistas/Nacional/15/foto_00015.webp",
    "audio": "http://localhost:3000/MBN/Artistas/Nacional/15/audio_00015.mp3"
  }
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Artista actualizado |
| `400` | Validación fallida |
| `404` | Artista no encontrado |
| `500` | Error interno |

---

## 5. CMS — Booking

### `POST /api/admin/booking`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del artista |
| `descripcion` | string | Sí | Descripción completa |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres |
| `genero` | string | Sí | Género musical |
| `ciudad` | string | Sí | Ciudad |
| `foto` | file | Sí | Imagen |
| `cancion1` | file | Sí | Audio principal MP3 (máx. 15 MB) |
| `cancion2` | file | No | Audio secundario MP3 (máx. 15 MB) |
| `estado` | string | No | `activo` (default) / `inactivo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Artista de booking registrado correctamente.",
  "bok_id": 8,
  "slug": "nombre-artista",
  "url_foto": "http://localhost:3000/MBN/Booking/8/foto_00008.webp",
  "url_cancion1": "http://localhost:3000/MBN/Booking/8/cancion1_00008.mp3",
  "url_cancion2": null
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Registro creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/booking/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `nombre`, `descripcion`, `descripcion_corta`, `genero`, `ciudad`, `estado`, `slug`, `foto`, `cancion1`, `cancion2`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Booking actualizado correctamente.",
  "bok_id": 8,
  "slug": "nombre-artista",
  "url_foto": "http://localhost:3000/MBN/Booking/8/foto_00008.webp",
  "url_cancion1": "http://localhost:3000/MBN/Booking/8/cancion1_00008.mp3",
  "url_cancion2": "http://localhost:3000/MBN/Booking/8/cancion2_00008.mp3"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 6. CMS — Noticias

### `POST /api/admin/noticias`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `titulo` | string | Sí | Título |
| `autor` | string | Sí | Autor |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres |
| `contenido` | string | Sí | HTML/texto |
| `foto` | file | Sí | Imagen principal |
| `foto_fondo` | file | No | Imagen de fondo |
| `estado` | string | No | `activo` (default) / `inactivo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Noticia registrada correctamente.",
  "not_id": 30,
  "slug": "titulo-de-la-noticia"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Noticia creada |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/noticias/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `titulo`, `autor`, `descripcion_corta`, `contenido`, `estado`, `slug`, `foto`, `foto_fondo`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Noticia actualizada correctamente.",
  "slug": "titulo-de-la-noticia",
  "urls": {
    "foto": "http://localhost:3000/MBN/Noticias/30/foto_00030.webp",
    "foto_fondo": "http://localhost:3000/MBN/Noticias/30/foto_fondo_00030.webp"
  }
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizada |
| `400` | Validación fallida |
| `404` | No encontrada |
| `500` | Error interno |

---

## 7. CMS — Comentarios

### `PUT /api/admin/comentarios/:id`

Modera un comentario o respuesta.

**Auth:** 🔒 · **Content-Type:** `application/json` o `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del autor |
| `correo` | string | Sí | Correo |
| `comentario` | string | Sí | Texto |
| `estado` | string | Sí | `pendiente`, `aprobado`, `rechazado`, `inactivo` |

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Comentario actualizado correctamente.",
  "estado_actual": "aprobado"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 8. CMS — Servicios

### `POST /api/admin/servicios`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del servicio |
| `descripcion` | string | Sí | Descripción completa |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres |
| `mensaje` | string | Sí | Mensaje/CTA |
| `foto` | file | Sí | Imagen |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Servicio registrado correctamente."
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/servicios/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `nombre`, `descripcion`, `descripcion_corta`, `mensaje`, `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Servicio actualizado correctamente.",
  "url_foto": "http://localhost:3000/MBN/Servicios/3/foto_00003.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 9. CMS — Eventos

### `POST /api/admin/eventos`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del evento |
| `descripcion` | string | Sí | Descripción completa |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres |
| `mensaje` | string | Sí | Mensaje/CTA |
| `foto` | file | Sí | Imagen |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Evento registrado correctamente."
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/eventos/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `nombre`, `descripcion`, `descripcion_corta`, `mensaje`, `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Evento actualizado correctamente.",
  "url_foto": "http://localhost:3000/MBN/Eventos/4/foto_00004.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 10. CMS — Cartelera de Recomendados

### `POST /api/admin/cartelera`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `titulo` | string | Sí | Título del evento recomendado |
| `lugar` | string | Sí | Lugar |
| `fecha` | string (date) | Sí | `YYYY-MM-DD` |
| `foto` | file | Sí | Imagen |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Evento de cartelera registrado correctamente.",
  "url_foto": "http://localhost:3000/MBN/Cartelera/9/foto_00009.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/cartelera/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `titulo`, `lugar`, `fecha`, `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Cartelera actualizada correctamente.",
  "url_foto": "http://localhost:3000/MBN/Cartelera/9/foto_00009.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 11. CMS — Patrocinadores

### `POST /api/admin/patrocinadores`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del patrocinador |
| `link` | string | Sí | URL del sitio |
| `logo` | file | Sí | Logotipo |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Patrocinador registrado correctamente.",
  "url_asignada": "http://localhost:3000/MBN/Patrocinadores/6/foto_00006.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/patrocinadores/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `nombre`, `link`, `estado`, `foto` (logo).

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Patrocinador actualizado correctamente.",
  "url_foto": "http://localhost:3000/MBN/Patrocinadores/6/foto_00006.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 12. CMS — MBN Awards

Cada edición anual se representa con un collage de **1 a 4 fotos** y un enlace al álbum. Ya no existen registros hijos de "ganadores".

### `POST /api/admin/mbn-awards`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `anio` | int | Sí | Año de 4 dígitos, único |
| `link_album` | string | Sí | URL del álbum oficial |
| `fotos` | file[] | Sí | 1 a 4 imágenes (campo repetido `fotos`) |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Edición de MBN Awards registrada correctamente.",
  "awa_id": 5,
  "anio": 2026,
  "fotos": [
    "http://localhost:3000/MBN/Awards/2026/foto_1_00001.webp",
    "http://localhost:3000/MBN/Awards/2026/foto_2_00002.webp"
  ],
  "link_album": "https://drive.google.com/...",
  "estado": "activo"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Edición creada |
| `400` | Año inválido o duplicado, falta álbum, sin fotos o más de 4 |
| `500` | Error interno |

---

### `PUT /api/admin/mbn-awards/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `anio` | int | Nuevo año (si cambia, se reubican las fotos) |
| `link_album` | string | Nuevo enlace |
| `estado` | string | `activo` / `inactivo` |
| `fotos_conservar` | JSON string / string | Fotos actuales que se mantienen (array o ruta única) |
| `fotos` | file[] | Fotos nuevas a agregar |

**Regla:** el total final (conservadas + nuevas) debe quedar entre **1 y 4**.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Edición de MBN Awards actualizada correctamente.",
  "anio": 2026,
  "total_fotos": 3,
  "fotos": [
    "http://localhost:3000/MBN/Awards/2026/foto_1_00001.webp",
    "http://localhost:3000/MBN/Awards/2026/foto_2_00002.webp",
    "http://localhost:3000/MBN/Awards/2026/foto_3_00003.webp"
  ],
  "link_album": "https://drive.google.com/...",
  "estado": "activo"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Año inválido o collage fuera de 1–4 |
| `404` | Edición no encontrada |
| `500` | Error interno |

---

## 13. CMS — Registro de Radios

### `PUT /api/admin/registro-radios/:id`

Modera una solicitud de registro de medio externo.

**Auth:** 🔒 · **Content-Type:** `application/json` o `multipart/form-data` (sin archivos)

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del medio |
| `tipo` | string | Sí | `Radio`, `TV`, `Web` |
| `correo` | string | Sí | Correo |
| `telefono` | string | Sí | Teléfono móvil |
| `nombre_contacto` | string | Sí | Persona de contacto |
| `genero` | string | Sí | Género/audiencia |
| `edad_audiencia` | string | Sí | Rango de edad |
| `direccion` | string | No | Dirección |
| `telefono_fijo` | string | No | Teléfono fijo |
| `contenido_mensual` | string | No | `Si` (default) / `No` |
| `estado` | string | Sí | `pendiente`, `aprobado`, `rechazado`, `inactivo` |

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Registro de radio actualizado correctamente.",
  "estado_actual": "aprobado"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 14. CMS — Banners

### `POST /api/admin/banners`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `foto` | file | Sí | Imagen del banner |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Banner registrado correctamente.",
  "ban_id": 7,
  "estado": "activo",
  "url_foto": "http://localhost:3000/MBN/Banners/7/foto_00007.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Falta la imagen o formato inválido |
| `500` | Error interno |

---

### `PUT /api/admin/banners/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Banner actualizado correctamente.",
  "ban_id": 7,
  "estado": "activo",
  "url_foto": "http://localhost:3000/MBN/Banners/7/foto_00007.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 15. CMS — Video Destacado (MBN TV)

### `PUT /api/admin/video-destacado`

Registra o actualiza el video único de MBN TV (registro `id = 1`).

**Auth:** 🔒 · **Content-Type:** `application/json`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `enlace_youtube` | string | Sí | URL válida de YouTube (normal, corta o embed) |
| `titulo` | string | No | Título del video |

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Video destacado actualizado correctamente.",
  "titulo": "MBN TV en vivo",
  "enlace_youtube": "https://www.youtube.com/watch?v=abc123"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado/creado |
| `400` | Enlace faltante o URL de YouTube inválida |
| `500` | Error interno |

> El video se consume públicamente dentro de `GET /api/inicio/medios-mbn`. El endpoint anterior `GET /api/inicio/video-destacado` fue retirado.

---

## 16. CMS — Proyectos

### `POST /api/admin/proyectos`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `categoria` | string | Sí | `cultural` o `social` |
| `titulo` | string | Sí | Título |
| `ubicacion` | string | Sí | Ubicación |
| `fecha` | string | Sí | Texto libre (ej. `Octubre 2026`) |
| `descripcion` | string | Sí | Descripción completa |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres |
| `foto` | file | Sí | Imagen |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Proyecto registrado correctamente.",
  "pro_id": 12,
  "categoria": "cultural",
  "url_foto": "http://localhost:3000/MBN/Proyectos/12/foto_00012.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/proyectos/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `categoria`, `titulo`, `ubicacion`, `fecha`, `descripcion`, `descripcion_corta`, `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Proyecto actualizado correctamente.",
  "url_foto": "http://localhost:3000/MBN/Proyectos/12/foto_00012.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 17. CMS — MBN Radio

### `POST /api/admin/mbn-radio`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `tipo` | string | No | `emisora` (default) o `tarjeta` |
| `titulo` | string | Sí | Título |
| `url_enlace` | string | Sí | URL del stream o botón |
| `foto` | file | Sí | Imagen/logo |
| `emisora` | string | Condicional | Obligatoria si `tipo = emisora` |
| `descripcion` | string | Condicional | Obligatoria si `tipo = emisora` |
| `mostrar_en_home` | boolean | No | Default `0`; si es `1`, desmarca las demás emisoras |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Registro de MBN Radio creado correctamente.",
  "rad_id": 4,
  "tipo": "emisora",
  "mostrar_en_home": true,
  "url_foto": "http://localhost:3000/MBN/Radio/4/foto_00004.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación o archivos faltantes |
| `500` | Error interno |

---

### `PUT /api/admin/mbn-radio/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `tipo`, `titulo`, `emisora`, `descripcion`, `url_enlace`, `mostrar_en_home`, `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Registro de MBN Radio actualizado correctamente.",
  "rad_id": 4,
  "tipo": "emisora",
  "mostrar_en_home": false,
  "estado": "activo",
  "url_foto": "http://localhost:3000/MBN/Radio/4/foto_00004.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 18. CMS — Evento Especial

### `POST /api/admin/evento-especial`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `titulo` | string | Sí | Título del evento |
| `fecha` | string | Sí | Texto libre (ej. `15 de diciembre de 2026`) |
| `lugar` | string | Sí | Lugar |
| `texto` | string | Sí | Contenido completo |
| `descripcion_corta` | string | Sí | Máx. 120 caracteres |
| `url_externa` | string | Sí | URL de compra/información |
| `foto_principal` | file | Sí | Imagen principal |
| `collage_fotos` | file[] | Sí | 1 a 5 imágenes (campo repetido `collage_fotos`) |
| `estado` | string | No | Default `inactivo`; al activar desactiva los demás |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Evento especial registrado correctamente.",
  "esp_id": 3,
  "slug": "titulo-del-evento",
  "estado": "inactivo",
  "foto_principal": "http://localhost:3000/MBN/EventoEspecial/3/foto_principal_00003.webp",
  "collage_fotos": [
    "http://localhost:3000/MBN/EventoEspecial/3/collage_1_00003.webp",
    "http://localhost:3000/MBN/EventoEspecial/3/collage_2_00003.webp"
  ]
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Validación, collage vacío o más de 5 fotos |
| `500` | Error interno |

---

### `PUT /api/admin/evento-especial/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `titulo`, `fecha`, `lugar`, `texto`, `descripcion_corta`, `url_externa`, `estado`, `slug` | varios | Opcionales |
| `foto_principal` | file | Reemplaza la principal |
| `collage_fotos` | file[] | Nuevas fotos del collage |
| `fotos_conservar` | JSON string / string | Fotos actuales que se mantienen |

**Regla:** el collage final debe quedar entre **1 y 5** fotos. Al activar, se desactivan los demás eventos especiales.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Evento especial actualizado correctamente.",
  "slug": "titulo-del-evento",
  "estado": "activo",
  "foto_principal": "http://localhost:3000/MBN/EventoEspecial/3/foto_principal_00003.webp",
  "collage_fotos": [
    "http://localhost:3000/MBN/EventoEspecial/3/collage_1_00003.webp"
  ]
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación o collage fuera de 1–5 |
| `404` | No encontrado |
| `500` | Error interno |

---

## 19. CMS — Logos de Marca

### `POST /api/admin/logos-marca`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `foto` | file | Sí | Logo |
| `estado` | string | No | Default `activo` |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Logo registrado correctamente.",
  "log_id": 5,
  "estado": "activo",
  "url_foto": "http://localhost:3000/MBN/LogosMarca/5/foto_00005.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Creado |
| `400` | Falta la imagen o formato inválido |
| `500` | Error interno |

---

### `PUT /api/admin/logos-marca/:id`

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

Campos opcionales: `estado`, `foto`.

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Logo actualizado correctamente.",
  "log_id": 5,
  "estado": "activo",
  "url_foto": "http://localhost:3000/MBN/LogosMarca/5/foto_00005.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Actualizado |
| `400` | Validación fallida |
| `404` | No encontrado |
| `500` | Error interno |

---

## 20. CMS — Quiénes Somos

### `PUT /api/admin/quienes-somos`

Crea o actualiza el registro único (`id = 1`). Si el registro no existe, todos los campos son obligatorios; si existe, todos son opcionales.

**Auth:** 🔒 · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `titulo` | string | Condicional | Título |
| `descripcion_corta` | string | Condicional | Máx. 160 caracteres (SEO) |
| `contenido` | string | Condicional | HTML permitido |
| `foto` | file | Condicional | Imagen principal |

**Respuesta 200:**
```json
{
  "success": true,
  "message": "Quiénes Somos actualizado correctamente.",
  "titulo": "Quiénes Somos",
  "seo_descripcion": "Conoce la historia y el equipo detrás de MBN.",
  "url_foto": "http://localhost:3000/MBN/QuienesSomos/foto_00001.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Creado/actualizado |
| `400` | Faltan campos en la creación inicial |
| `500` | Error interno |

---

# 🌐 API Pública

## 21. Formularios Públicos

### `POST /api/formularios/artistas`

Registra una postulación de artista. El registro queda en estado `pendiente` y se notifica al administrador por correo. `anio_inicio` se asigna automáticamente con el año actual.

**Auth:** ❌ · **Content-Type:** `multipart/form-data`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `categoria` | string | Sí | `nacional` o `internacional` |
| `nombre` | string | Sí | Nombre artístico |
| `pais` | string | Sí | País |
| `cancion` | string | Sí | Tema propuesto |
| `genero` | string | Sí | Género musical |
| `telefono` | string | Sí | Teléfono (solo dígitos; se ignoran `+` y espacios) |
| `correo` | string | Sí | Correo válido |
| `foto` | file | Sí | Imagen (máx. 5 MB) |
| `audio` | file | Sí | Audio MP3 (máx. 15 MB) |
| `biografia` | string | No | Texto libre |
| `fecha_estreno` | string | No | Texto libre |
| `redes` | JSON string | No | Redes sociales |

> La `descripcion_corta` se guarda temporalmente como `"Pendiente de revisión."` hasta que un administrador la complete al aprobar.

**Respuesta 201:**
```json
{
  "success": true,
  "code": "ARTIST_REGISTERED",
  "message": "Tu postulación artística ha sido registrada con éxito. Entrará en estado pendiente de revisión.",
  "att_id": 22,
  "slug": "nombre-artistico",
  "url_foto_guardada": "http://localhost:3000/MBN/Artistas/Nacional/22/foto_00022.webp",
  "url_audio_guardado": "http://localhost:3000/MBN/Artistas/Nacional/22/audio_00022.mp3"
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Postulación registrada |
| `400` | `MISSING_FILES`, `MISSING_FIELDS`, `INVALID_EMAIL`, `INVALID_PHONE`, `INVALID_IMAGE_FORMAT`, `INVALID_AUDIO_FORMAT`, `IMAGE_TOO_LARGE`, `AUDIO_TOO_LARGE` |
| `409` | `DUPLICATE_IN_PROGRESS` (solicitud idéntica en proceso) o `SONG_ALREADY_REGISTERED` (misma canción ya registrada por ese correo/nombre en estado pendiente o aprobado) |
| `500` | Error interno |

---

### `POST /api/formularios/radios`

Registra una solicitud de medio externo (radio, TV o web).

**Auth:** ❌ · **Content-Type:** `application/json` o `multipart/form-data` (sin archivos)

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `nombre` | string | Sí | Nombre del medio |
| `tipo` | string | Sí | `Radio`, `TV`, `Web` |
| `correo` | string | Sí | Correo válido |
| `telefono` | string | Sí | Teléfono móvil (solo dígitos) |
| `nombre_contacto` | string | Sí | Persona de contacto |
| `genero` | string | Sí | Género/audiencia |
| `edad_audiencia` | string | Sí | Rango de edad |
| `direccion` | string | No | Dirección |
| `telefono_fijo` | string | No | Teléfono fijo (solo dígitos) |
| `contenido_mensual` | string | No | `Si` (default) / `No` |

**Respuesta 201:**
```json
{
  "success": true,
  "code": "MEDIA_REGISTERED",
  "message": "Medio de comunicación registrado con éxito y en espera de auditoría.",
  "reg_id": 9
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Solicitud registrada |
| `400` | `MISSING_FIELDS`, `INVALID_EMAIL`, `INVALID_PHONE`, `INVALID_LANDLINE` |
| `409` | `DUPLICATE_IN_PROGRESS` (solicitud idéntica en proceso) o `MEDIA_ALREADY_REGISTERED` (mismo nombre y correo ya registrados en estado pendiente o aprobado) |
| `500` | Error interno |

---

## 22. Inicio / Home

Todos los endpoints son públicos y devuelven contenido publicado (estado `activo`, o `aprobado` en el caso de artistas).

### `GET /api/inicio/menu-evento`

Devuelve el evento especial activo para el menú de navegación.

**Respuesta 200 (con evento):**
```json
{
  "activo": true,
  "evento": {
    "id": 3,
    "titulo": "MBN Fest 2026",
    "slug": "mbn-fest-2026"
  }
}
```

**Respuesta 200 (sin evento):**
```json
{ "activo": false, "evento": null }
```

---

### `GET /api/inicio/evento-especial`

Tarjeta resumida del evento especial activo para el home.

**Respuesta 200 (con evento):**
```json
{
  "activo": true,
  "data": {
    "id": 3,
    "titulo": "MBN Fest 2026",
    "slug": "mbn-fest-2026",
    "foto": "http://localhost:3000/MBN/EventoEspecial/3/foto_principal_00003.webp",
    "link1": "/evento-especial/mbn-fest-2026",
    "link2": "https://ticketshow.com.ec/evento"
  }
}
```

**Respuesta 200 (sin evento):**
```json
{ "activo": false, "data": null }
```

> Para el detalle completo usar `GET /api/evento-especial`.

---

### `GET /api/inicio/medios-mbn`

Agrupa los contenidos de medios de la home: MBN TV, MBN Radio y Evento Especial.

**Respuesta 200:**
```json
{
  "mbn_tv": {
    "titulo": "MBN TV en vivo",
    "enlace_youtube": "https://www.youtube.com/watch?v=abc123",
    "fecha_actualizacion": "2026-11-20 10:00:00"
  },
  "mbn_radio": {
    "id": 4,
    "titulo": "MBN Radio",
    "emisora": "MBN Radio Ecuador",
    "descripcion": "La señal oficial de MBN.",
    "foto": "http://localhost:3000/MBN/Radio/4/foto_00004.webp",
    "link_streaming": "https://stream.mbn.com/live"
  },
  "evento_especial": {
    "id": 3,
    "titulo": "MBN Fest 2026",
    "slug": "mbn-fest-2026",
    "foto": "http://localhost:3000/MBN/EventoEspecial/3/foto_principal_00003.webp",
    "link1": "/evento-especial/mbn-fest-2026",
    "link2": "https://ticketshow.com.ec/evento"
  }
}
```

Cada bloque puede ser `null` si no hay contenido activo.

---

### `GET /api/inicio/ultimos-lanzamientos`

Devuelve hasta **9 artistas nacionales** aprobados, del más reciente al más antiguo.

**Respuesta 200:**
```json
[
  {
    "id": 22,
    "slug": "nombre-artistico",
    "foto": "http://localhost:3000/MBN/Artistas/Nacional/22/foto_00022.webp",
    "nombre": "Nombre Artístico",
    "cancion": "Tema Nuevo",
    "tipo": "nacional",
    "pais": "Ecuador",
    "fecha_estreno": "2026",
    "seo_descripcion": "Escucha Tema Nuevo de Nombre Artístico en MBN Ecuador."
  }
]
```

---

### `GET /api/inicio/booking-popular`

Devuelve hasta **9 artistas de booking** activos, ordenados por fecha de creación descendente.

**Respuesta 200:**
```json
[
  {
    "id": 8,
    "slug": "nombre-artista",
    "foto": "http://localhost:3000/MBN/Booking/8/foto_00008.webp",
    "nombre": "Nombre Artista",
    "genero_musica": "Pop",
    "acerca_del_artista": "Descripción truncada a 100 caracteres...",
    "seo_descripcion": "Contrata a Nombre Artista para tu evento en MBN Ecuador."
  }
]
```

---

### `GET /api/inicio/banners`

**Respuesta 200:**
```json
[
  {
    "id": 7,
    "foto": "http://localhost:3000/MBN/Banners/7/foto_00007.webp"
  }
]
```

---

### `GET /api/inicio/ultimas-noticias`

Devuelve las **3 noticias** activas más recientes.

**Respuesta 200:**
```json
[
  {
    "id": 30,
    "slug": "titulo-de-la-noticia",
    "foto": "http://localhost:3000/MBN/Noticias/30/foto_00030.webp",
    "titulo": "Título de la noticia",
    "fecha_publicacion": "2026-11-20",
    "seo_descripcion": "Resumen de la noticia...",
    "contenido_corto": "Primeros 200 caracteres del contenido..."
  }
]
```

---

### `GET /api/inicio/cartelera-recomendados`

Devuelve hasta **6 eventos** activos con fecha igual o posterior a hoy, ordenados por fecha ascendente.

**Respuesta 200:**
```json
[
  {
    "car_id": 9,
    "titulo": "Concierto MBN",
    "lugar": "Guayaquil",
    "fecha": "2026-12-15",
    "foto": "http://localhost:3000/MBN/Cartelera/9/foto_00009.webp",
    "slug": "concierto-mbn"
  }
]
```

---

### `GET /api/inicio/logos-marca`

**Respuesta 200:**
```json
[
  {
    "id": 5,
    "foto": "http://localhost:3000/MBN/LogosMarca/5/foto_00005.webp"
  }
]
```

---

### `GET /api/inicio/patrocinadores`

**Respuesta 200:**
```json
[
  {
    "id": 6,
    "nombre": "Patrocinador",
    "link": "https://patrocinador.com",
    "foto": "http://localhost:3000/MBN/Patrocinadores/6/foto_00006.webp"
  }
]
```

---

### `GET /api/inicio/premios-anios`

Devuelve los años de MBN Awards activos, ordenados de forma descendente.

**Respuesta 200:**
```json
[
  { "anio": 2026, "slug": "2026" },
  { "anio": 2025, "slug": "2025" }
]
```

---

## 23. Lanzamientos

### `GET /api/lanzamientos/nacionales`

Catálogo de artistas nacionales aprobados, paginado.

**Query Parameters:**

| Param | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| `page` | int | `1` | Página |
| `limit` | int | `9` | Registros por página (máx. 50) |
| `anio` | int | — | Filtra por `anio_inicio` |
| `orden` | string | `desc` | `desc` o `asc` por fecha de creación |

**Respuesta 200:**
```json
{
  "artistas": [
    {
      "id": 22,
      "slug": "nombre-artistico",
      "foto": "http://localhost:3000/MBN/Artistas/Nacional/22/foto_00022.webp",
      "nombre": "Nombre Artístico",
      "cancion": "Tema Nuevo",
      "tipo": "nacional",
      "pais": "Ecuador",
      "anio": 2026,
      "fecha_estreno": "2026",
      "seo_descripcion": "Escucha Tema Nuevo de Nombre Artístico en MBN Ecuador."
    }
  ],
  "pagination": {
    "total_records": 45,
    "total_pages": 5,
    "actual_page": 1,
    "limit": 9
  }
}
```

---

### `GET /api/lanzamientos/internacionales`

Idéntico a `/nacionales`, pero solo artistas con `categoria = internacional`.

**Query Parameters:** `page`, `limit`, `anio`, `orden`.

**Respuesta 200:** misma estructura que `/nacionales` con `tipo: "Internacional"`.

---

### `GET /api/lanzamientos/detalle/:identificador`

Obtiene el detalle completo de un artista aprobado.

**Path Parameter:** `identificador` — slug o `att_id`.

**Respuesta 200:**
```json
{
  "id": 22,
  "slug": "nombre-artistico",
  "nombre": "Nombre Artístico",
  "cancion": "Tema Nuevo",
  "colaboradores": "Información en biografía",
  "descripcion_cancion": "Biografía y descripción del artista.",
  "seo_descripcion": "Escucha Tema Nuevo de Nombre Artístico en MBN Ecuador.",
  "url_spotify": "https://open.spotify.com/...",
  "url_youtube": "https://youtube.com/watch?v=...",
  "url_youtube_2": "https://youtube.com/watch?v=...",
  "url_redes_sociales": {
    "instagram": "https://instagram.com/...",
    "facebook": "https://facebook.com/..."
  },
  "genero": "Pop",
  "estreno": "2026",
  "anio": 2026,
  "pais": "Ecuador",
  "tipo": "nacional",
  "audio_preview": "http://localhost:3000/MBN/Artistas/Nacional/22/audio_00022.mp3",
  "foto_perfil": "http://localhost:3000/MBN/Artistas/Nacional/22/foto_00022.webp"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Detalle del artista |
| `404` | Artista no encontrado o no aprobado |
| `500` | Error interno |

---

## 24. Booking Público

### `GET /api/booking/generos`

Devuelve los géneros musicales disponibles en el catálogo de booking.

**Respuesta 200:**
```json
[
  { "title": "Pop", "value": "pop" },
  { "title": "Rock", "value": "rock" }
]
```

---

### `GET /api/booking`

Catálogo de artistas de booking activos, paginado.

**Query Parameters:**

| Param | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| `page` | int | `1` | Página |
| `limit` | int | `9` | Registros por página (máx. 50) |
| `genero` | string | — | Filtro por género |
| `busqueda` | string | — | Búsqueda por nombre o descripción |

**Respuesta 200:**
```json
{
  "artistas": [
    {
      "id": 8,
      "slug": "nombre-artista",
      "foto": "http://localhost:3000/MBN/Booking/8/foto_00008.webp",
      "nombre": "Nombre Artista",
      "genero_musica": "Pop",
      "acerca_del_artista": "Descripción del artista...",
      "seo_descripcion": "Contrata a Nombre Artista para tu evento en MBN Ecuador."
    }
  ],
  "pagination": {
    "total_records": 12,
    "total_pages": 2,
    "actual_page": 1,
    "limit": 9
  }
}
```

---

### `GET /api/booking/detalle/:identificador`

**Path Parameter:** `identificador` — slug o `bok_id`.

**Respuesta 200:**
```json
{
  "success": true,
  "id": 8,
  "slug": "nombre-artista",
  "nombre": "Nombre Artista",
  "colaboradores": "No especificado",
  "acerca_del_artista": "Descripción completa...",
  "seo_descripcion": "Contrata a Nombre Artista para tu evento en MBN Ecuador.",
  "genero_musica_artista": "Pop",
  "ciudad": "Quito",
  "pais": "Ecuador",
  "foto_perfil": "http://localhost:3000/MBN/Booking/8/foto_00008.webp",
  "cancion_1": "http://localhost:3000/MBN/Booking/8/cancion1_00008.mp3",
  "cancion_2": "http://localhost:3000/MBN/Booking/8/cancion2_00008.mp3"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Detalle del artista |
| `400` | Identificador inválido |
| `404` | No encontrado o inactivo |
| `500` | Error interno |

---

## 25. MBN News (Noticias)

### `GET /api/noticias`

**Query Parameters:**

| Param | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| `page` | int | `1` | Página |
| `limit` | int | `9` | Registros por página (máx. 50) |

**Respuesta 200:**
```json
{
  "noticias": [
    {
      "id": 30,
      "slug": "titulo-de-la-noticia",
      "foto": "http://localhost:3000/MBN/Noticias/30/foto_00030.webp",
      "titulo": "Título de la noticia",
      "contenido_corto": "Primeros 200 caracteres...",
      "fecha_publicacion": "2026-11-20"
    }
  ],
  "pagination": {
    "total_records": 24,
    "total_pages": 3,
    "actual_page": 1,
    "limit": 9
  }
}
```

---

### `GET /api/noticias/detalle/:identificador`

**Path Parameter:** `identificador` — slug o `not_id`.

**Respuesta 200:**
```json
{
  "success": true,
  "id": 30,
  "slug": "titulo-de-la-noticia",
  "autor": "Redacción MBN",
  "seo": "Resumen de la noticia...",
  "url_foto": "http://localhost:3000/MBN/Noticias/30/foto_00030.webp",
  "foto_secundaria": "http://localhost:3000/MBN/Noticias/30/foto_fondo_00030.webp",
  "fecha_publicacion": "2026-11-20",
  "titulo_publicacion": "Título de la noticia",
  "contenido": "<p>Contenido completo...</p>",
  "slug_noticia_anterior": "noticia-anterior",
  "slug_noticia_siguiente": "noticia-siguiente",
  "comentarios": [
    {
      "id_comentario": 1,
      "usuario": "Lector",
      "comentario": "Excelente noticia",
      "fecha": "2026-11-20",
      "tipo_nodo": "comentario",
      "puede_responder": true,
      "respuestas": [
        {
          "id_comentario": 2,
          "usuario": "MBN",
          "comentario": "Gracias por tu comentario",
          "fecha": "2026-11-20",
          "tipo_nodo": "respuesta",
          "puede_responder": true,
          "respuestas": [
            {
              "id_comentario": 3,
              "usuario": "Lector",
              "comentario": "Réplica de tercer nivel",
              "fecha": "2026-11-20",
              "tipo_nodo": "respuesta_hilo",
              "puede_responder": false
            }
          ]
        }
      ]
    }
  ]
}
```

> `tipo_nodo`: `comentario` (nivel 1), `respuesta` (nivel 2), `respuesta_hilo` (nivel 3, sin más respuestas).

| Código | Descripción |
|--------|-------------|
| `200` | Detalle de la noticia |
| `404` | Noticia no encontrada o inactiva |
| `500` | Error interno |

---

### `POST /api/noticias/comentario`

Publica un comentario o respuesta. El comentario se guarda directamente como `aprobado` (no pasa por moderación previa).

**Auth:** ❌ · **Content-Type:** `application/json`

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| `id_noticia` | int | Sí | ID de la noticia |
| `usuario` | string | Sí | Nombre del autor |
| `comentario` | string | Sí | Texto del comentario |
| `correo` | string | No | Correo del autor |
| `parent_id` | int | No | ID del comentario padre (máx. 3 niveles) |

**Respuesta 201:**
```json
{
  "success": true,
  "message": "Comentario agregado con éxito.",
  "com_id": 12
}
```

**Respuesta 201 (respuesta):**
```json
{
  "success": true,
  "message": "Respuesta registrada con éxito.",
  "com_id": 13
}
```

| Código | Descripción |
|--------|-------------|
| `201` | Comentario/respuesta creado |
| `400` | El comentario padre pertenece a otra noticia o se superó el límite de profundidad |
| `404` | Noticia o comentario padre no encontrado |
| `500` | Error interno o campos obligatorios ausentes |

---

## 26. Servicios

### `GET /api/servicios`

**Respuesta 200:**
```json
[
  {
    "id": 3,
    "nombre": "Producción de eventos",
    "foto": "http://localhost:3000/MBN/Servicios/3/foto_00003.webp",
    "descripcion": "Descripción completa...",
    "seo_descripcion": "Descripción breve...",
    "mensaje": "Cotiza tu evento con MBN."
  }
]
```

---

## 27. Eventos

### `GET /api/eventos`

**Respuesta 200:**
```json
[
  {
    "id": 4,
    "nombre": "Producción MBN",
    "foto": "http://localhost:3000/MBN/Eventos/4/foto_00004.webp",
    "descripcion": "Descripción completa...",
    "seo_descripcion": "Descripción breve...",
    "mensaje": "Contáctanos para tu evento."
  }
]
```

---

## 28. MBN Awards

### `GET /api/mbn-awards/anios`

**Respuesta 200:**
```json
[
  { "id": 5, "anio": 2026, "slug": "2026" },
  { "id": 4, "anio": 2025, "slug": "2025" }
]
```

---

### `GET /api/mbn-awards/todos`

Galería plana con hasta **16 fotos** de todas las ediciones activas.

**Respuesta 200:**
```json
{
  "total_fotos": 8,
  "galeria": [
    {
      "id_edicion": 5,
      "anio": 2026,
      "alt": "Premios MBN 2026",
      "foto": "http://localhost:3000/MBN/Awards/2026/foto_1_00001.webp",
      "link_album": "https://drive.google.com/..."
    }
  ]
}
```

---

### `GET /api/mbn-awards/detalle/:identificador`

**Path Parameter:** `identificador` — año de 4 dígitos (ej. `2026`) o `awa_id`.

**Respuesta 200:**
```json
{
  "id": 5,
  "anio": 2026,
  "alt": "Premios MBN 2026",
  "fotos": [
    "http://localhost:3000/MBN/Awards/2026/foto_1_00001.webp",
    "http://localhost:3000/MBN/Awards/2026/foto_2_00002.webp"
  ],
  "link_album": "https://drive.google.com/..."
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Detalle de la edición |
| `400` | Identificador no numérico |
| `404` | Edición no encontrada o inactiva |
| `500` | Error interno |

> Ya no se devuelve el arreglo `ganadores`; cada edición es un collage de 1–4 fotos + `link_album`.

---

## 29. Evento Especial

### `GET /api/evento-especial`

Devuelve el evento especial activo con todo su contenido.

**Respuesta 200:**
```json
{
  "activo": true,
  "id": 3,
  "titulo": "MBN Fest 2026",
  "slug": "mbn-fest-2026",
  "fecha": "15 de diciembre de 2026",
  "lugar": "Guayaquil",
  "texto": "Contenido completo del evento...",
  "seo_descripcion": "Descripción breve del evento.",
  "foto_principal": "http://localhost:3000/MBN/EventoEspecial/3/foto_principal_00003.webp",
  "collage_fotos": [
    "http://localhost:3000/MBN/EventoEspecial/3/collage_1_00003.webp",
    "http://localhost:3000/MBN/EventoEspecial/3/collage_2_00003.webp"
  ],
  "url_externa": "https://www.instagram.com/...",
  "fecha_actualizacion": "2026-11-20 10:00:00"
}
```

**Respuesta 404 (sin evento activo):**
```json
{
  "activo": false,
  "error": "Actualmente no existe ningún evento especial activo."
}
```

---

## 30. MBN Radio

### `GET /api/mbn-radio`

Devuelve las emisoras activas y la tarjeta "Mundo Hits".

**Respuesta 200:**
```json
{
  "emisoras": [
    {
      "id": 4,
      "titulo": "MBN Radio",
      "emisora": "MBN Radio Ecuador",
      "descripcion": "La señal oficial de MBN.",
      "foto": "http://localhost:3000/MBN/Radio/4/foto_00004.webp",
      "link_streaming": "https://stream.mbn.com/live"
    }
  ],
  "mundo_hits": {
    "id": 5,
    "titulo": "Mundo Hits",
    "foto": "http://localhost:3000/MBN/Radio/5/foto_00005.webp",
    "link_boton": "https://mundo-hits.com"
  }
}
```

`mundo_hits` puede ser `null` si no hay tarjeta activa.

---

## 31. Proyectos

### `GET /api/proyectos`

**Query Parameters:**

| Param | Tipo | Default | Descripción |
|-------|------|---------|-------------|
| `categoria` | string | — | `cultural`, `social` o `todos` (omitir = todas) |
| `page` | int | `1` | Página |
| `limit` | int | `6` | Registros por página (máx. 50) |

**Respuesta 200:**
```json
{
  "proyectos": [
    {
      "id": 12,
      "categoria": "cultural",
      "titulo": "Festival de Arte Urbano",
      "ubicacion": "Guayaquil",
      "fecha": "Octubre 2026",
      "descripcion": "Descripción completa...",
      "seo_descripcion": "Descripción breve...",
      "foto": "http://localhost:3000/MBN/Proyectos/12/foto_00012.webp"
    }
  ],
  "pagination": {
    "total_records": 18,
    "total_pages": 3,
    "actual_page": 1,
    "limit": 6
  }
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Listado paginado |
| `400` | Categoría inválida |
| `500` | Error interno |

---

## 32. Quiénes Somos

### `GET /api/quienes-somos`

**Respuesta 200:**
```json
{
  "success": true,
  "titulo": "Quiénes Somos",
  "seo_descripcion": "Conoce la historia y el equipo detrás de MBN.",
  "foto": "http://localhost:3000/MBN/QuienesSomos/foto_00001.webp",
  "contenido": "<p>Contenido HTML...</p>",
  "fecha_actualizacion": "2026-11-20 10:00:00"
}
```

| Código | Descripción |
|--------|-------------|
| `200` | Contenido disponible |
| `404` | Contenido no registrado |
| `500` | Error interno |

---

# 📁 Anexos

## Recursos Estáticos

Los archivos multimedia se sirven sin autenticación bajo el prefijo `/MBN/` con caché de **30 días**:

```
GET /MBN/Artistas/{Nacional|Internacional}/{id}/{archivo}.webp
GET /MBN/Artistas/{Nacional|Internacional}/{id}/{archivo}.mp3
GET /MBN/Booking/{id}/{archivo}.webp
GET /MBN/Booking/{id}/{archivo}.mp3
GET /MBN/Noticias/{id}/{archivo}.webp
GET /MBN/Servicios/{id}/{archivo}.webp
GET /MBN/Eventos/{id}/{archivo}.webp
GET /MBN/Awards/{anio}/{archivo}.webp
GET /MBN/Banners/{id}/{archivo}.webp
GET /MBN/Patrocinadores/{id}/{archivo}.webp
GET /MBN/Cartelera/{id}/{archivo}.webp
GET /MBN/Proyectos/{id}/{archivo}.webp
GET /MBN/Radio/{id}/{archivo}.webp
GET /MBN/EventoEspecial/{id}/{archivo}.webp
GET /MBN/LogosMarca/{id}/{archivo}.webp
GET /MBN/QuienesSomos/{archivo}.webp
```

Los nombres de archivo son semánticos y llevan sufijo único de 5 dígitos (ej. `foto_principal_00042.webp`), lo que evita caché obsoleta al reemplazar archivos.

---

## Documentación Interactiva (Swagger UI)

```
GET /docs
```

Interfaz Swagger UI con todos los endpoints documentados interactivamente.

---

## Resumen Rápido de Endpoints

| Módulo | Método | Endpoint | Auth |
|--------|--------|----------|------|
| Auth | POST | `/api/auth/login` | ❌ |
| CMS Listados | GET | `/api/admin/:tabla` | 🔒 |
| CMS Estados | PUT | `/api/admin/artistas/estado/:id` | 🔒 |
| CMS Estados | PUT | `/api/admin/:tabla/estado/:id` | 🔒 |
| Artistas Admin | POST | `/api/admin/artistas` | 🔒 |
| Artistas Admin | PUT | `/api/admin/artistas/:id` | 🔒 |
| Booking Admin | POST | `/api/admin/booking` | 🔒 |
| Booking Admin | PUT | `/api/admin/booking/:id` | 🔒 |
| Noticias Admin | POST | `/api/admin/noticias` | 🔒 |
| Noticias Admin | PUT | `/api/admin/noticias/:id` | 🔒 |
| Comentarios Admin | PUT | `/api/admin/comentarios/:id` | 🔒 |
| Servicios Admin | POST | `/api/admin/servicios` | 🔒 |
| Servicios Admin | PUT | `/api/admin/servicios/:id` | 🔒 |
| Eventos Admin | POST | `/api/admin/eventos` | 🔒 |
| Eventos Admin | PUT | `/api/admin/eventos/:id` | 🔒 |
| Cartelera Admin | POST | `/api/admin/cartelera` | 🔒 |
| Cartelera Admin | PUT | `/api/admin/cartelera/:id` | 🔒 |
| Patrocinadores Admin | POST | `/api/admin/patrocinadores` | 🔒 |
| Patrocinadores Admin | PUT | `/api/admin/patrocinadores/:id` | 🔒 |
| Awards Admin | POST | `/api/admin/mbn-awards` | 🔒 |
| Awards Admin | PUT | `/api/admin/mbn-awards/:id` | 🔒 |
| Radios Admin | PUT | `/api/admin/registro-radios/:id` | 🔒 |
| Banners Admin | POST | `/api/admin/banners` | 🔒 |
| Banners Admin | PUT | `/api/admin/banners/:id` | 🔒 |
| Video Admin | PUT | `/api/admin/video-destacado` | 🔒 |
| Proyectos Admin | POST | `/api/admin/proyectos` | 🔒 |
| Proyectos Admin | PUT | `/api/admin/proyectos/:id` | 🔒 |
| MBN Radio Admin | POST | `/api/admin/mbn-radio` | 🔒 |
| MBN Radio Admin | PUT | `/api/admin/mbn-radio/:id` | 🔒 |
| Evento Especial Admin | POST | `/api/admin/evento-especial` | 🔒 |
| Evento Especial Admin | PUT | `/api/admin/evento-especial/:id` | 🔒 |
| Logos Marca Admin | POST | `/api/admin/logos-marca` | 🔒 |
| Logos Marca Admin | PUT | `/api/admin/logos-marca/:id` | 🔒 |
| Quiénes Somos Admin | PUT | `/api/admin/quienes-somos` | 🔒 |
| **Formularios** | POST | `/api/formularios/artistas` | ❌ |
| **Formularios** | POST | `/api/formularios/radios` | ❌ |
| **Inicio** | GET | `/api/inicio/menu-evento` | ❌ |
| **Inicio** | GET | `/api/inicio/evento-especial` | ❌ |
| **Inicio** | GET | `/api/inicio/medios-mbn` | ❌ |
| **Inicio** | GET | `/api/inicio/ultimos-lanzamientos` | ❌ |
| **Inicio** | GET | `/api/inicio/booking-popular` | ❌ |
| **Inicio** | GET | `/api/inicio/banners` | ❌ |
| **Inicio** | GET | `/api/inicio/ultimas-noticias` | ❌ |
| **Inicio** | GET | `/api/inicio/cartelera-recomendados` | ❌ |
| **Inicio** | GET | `/api/inicio/logos-marca` | ❌ |
| **Inicio** | GET | `/api/inicio/patrocinadores` | ❌ |
| **Inicio** | GET | `/api/inicio/premios-anios` | ❌ |
| **Lanzamientos** | GET | `/api/lanzamientos/nacionales` | ❌ |
| **Lanzamientos** | GET | `/api/lanzamientos/internacionales` | ❌ |
| **Lanzamientos** | GET | `/api/lanzamientos/detalle/:identificador` | ❌ |
| **Booking** | GET | `/api/booking/generos` | ❌ |
| **Booking** | GET | `/api/booking` | ❌ |
| **Booking** | GET | `/api/booking/detalle/:identificador` | ❌ |
| **MBN News** | GET | `/api/noticias` | ❌ |
| **MBN News** | GET | `/api/noticias/detalle/:identificador` | ❌ |
| **MBN News** | POST | `/api/noticias/comentario` | ❌ |
| **Servicios** | GET | `/api/servicios` | ❌ |
| **Eventos** | GET | `/api/eventos` | ❌ |
| **MBN Awards** | GET | `/api/mbn-awards/anios` | ❌ |
| **MBN Awards** | GET | `/api/mbn-awards/todos` | ❌ |
| **MBN Awards** | GET | `/api/mbn-awards/detalle/:identificador` | ❌ |
| **Evento Especial** | GET | `/api/evento-especial` | ❌ |
| **MBN Radio** | GET | `/api/mbn-radio` | ❌ |
| **Proyectos** | GET | `/api/proyectos` | ❌ |
| **Quiénes Somos** | GET | `/api/quienes-somos` | ❌ |

> **Leyenda:** 🔒 = Requiere `Authorization: Bearer <JWT>` · ❌ = Sin autenticación · Total: **65 endpoints**

---

## Cambios de esta Versión

Resumen del pull `aef8bbc..69a8322` (9 commits):

| Cambio | Detalle |
|--------|---------|
| **Redirecciones SEO eliminado** | Se retiraron `src/controllers/admin/redirecciones.controller.js`, `src/routes/redirecciones.routes.js` y la tabla quedó comentada en `base.sql`. |
| **MBN Awards rediseñado** | De estructura padre/hijos (`ganadores`) a collage de 1–4 fotos + `link_album` por año. Nuevos endpoints públicos `/anios`, `/todos`, `/detalle/:identificador`. |
| **Lanzamientos dividido** | Se reemplazó `GET /api/lanzamientos` por `/nacionales` e `/internacionales` (9 por página, filtros `anio` y `orden`). |
| **Nuevo módulo Proyectos** | Tabla `proyectos`, CRUD admin y `GET /api/proyectos` con filtro `cultural|social`. |
| **Nuevo módulo MBN Radio** | Tabla `mbn_radio` (emisoras + tarjeta Mundo Hits), CRUD admin y `GET /api/mbn-radio`. |
| **Nuevo módulo Evento Especial** | Tabla `evento_especial` con collage de 1–5 fotos, CRUD admin, `GET /api/evento-especial` y tarjetas en home. |
| **Nuevo módulo Logos de Marca** | Tabla `logos_marca`, CRUD admin y `GET /api/inicio/logos-marca`. |
| **Nuevo módulo Quiénes Somos** | Tabla `quienes_somos` (registro único), `PUT` admin y `GET /api/quienes-somos`. |
| **Home reorganizado** | Se agregaron `menu-evento`, `evento-especial`, `medios-mbn` y `logos-marca`; se retiró `video-destacado` (ahora dentro de `medios-mbn`). |
| **Últimos lanzamientos** | Ahora devuelve 9 artistas nacionales recientes (antes 3 nacionales + 3 internacionales). |
| **Rate limiting** | Global subió a 3000 req/15 min; login limitado a 20 req/15 min. |
| **Slugs y archivos** | Refactor de `slugify`: nombres semánticos con sufijo único y `slug` opcional en `PUT` de artistas, booking, noticias y evento especial. |
| **Comentarios públicos** | Se guardan directamente como `aprobado`; respuestas hasta 3 niveles (`respuesta_hilo`). |
| **Formularios** | Nuevos códigos de duplicado (`409`) y validaciones de correo/teléfono; `anio_inicio` automático. |
| **Errores globales** | Respuestas JSON estandarizadas para 404, CORS, JSON inválido, Multer y archivos grandes. |
