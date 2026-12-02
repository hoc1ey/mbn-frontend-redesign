# Feature: Registro de Artistas (Formulario público de postulación)

> **API de producción:** `https://api.mbnecuador.com` → `POST /api/formularios/artistas` (público, `multipart/form-data`).
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/artistas/registro.tsx`.
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

Formulario público de inscripción de artistas al catálogo MBN (sección clara `bg-[#fafafa]`, texto `slate-ink`, cabecera centrada con display XL). El registro queda en estado `pendiente` para moderación del panel CMS. Campos del prototipo: tipo (nacional/internacional), nombre artístico, país de residencia, año de inicio, biografía, nombre de la canción, género musical, fecha de estreno, teléfono, correo y redes (Spotify, YouTube, Facebook, Instagram, TikTok) + carga de foto promocional y audio de la canción. Al enviar, muestra pantalla de confirmación (check icon + mensaje).

## Rutas Next.js

- `app/artistas/registro/page.tsx` → `/artistas/registro` (Client Component por el formulario).
- Enlazada desde el nav (“REGISTRO ARTISTA CANCIÓN NUEVA”), el footer (“Registro de Artistas / Aplicar Ahora”) y el CTA del catálogo.

## Endpoint

`POST /api/formularios/artistas` — `multipart/form-data`. Content-Type lo maneja el navegador; NO enviar JSON.

| Campo API | Requerido | Mapeo desde el formulario |
|---|---|---|
| `categoria` | ✅ | `tipo` → `nacional` \| `internacional` |
| `nombre` | ✅ | nombre artístico |
| `pais` | ✅ | país o ciudad de residencia |
| `cancion` | ✅ | nombre del sencillo a postular |
| `genero` | ✅ | género musical |
| `telefono` | ✅ | solo dígitos (validar; el backend lo exige) |
| `correo` | ✅ | email |
| `foto` | ✅ | binario JPG/PNG/WEBP, máx 5 MB |
| `audio` | ✅ | binario **solo MP3**, máx 15 MB |
| `biografia` | ❌ | reseña de trayectoria |
| `fecha_estreno` | ❌ | fecha YYYY-MM-DD |
| `redes` | ❌ | JSON string: `{"spotify":"url","instagram":"url"}` — construir el objeto desde los inputs y serializar con `JSON.stringify` |

Respuesta 201: `{success, message, att_id, slug, url_foto_guardada, url_audio_guardado}`. Validaciones de backend que hay que preventir en el front: campos de texto faltantes y formatos/tamaños de archivo (400 con `success:false` y `error` en el body).

## Estructura de archivos

```
actions/artistas/            action-post-registro.ts (multipart; única salida a la API)
actions/artistas/            interface-registro-artistas.ts (types del form y respuesta)
components/registration/     registro-form.tsx, file-upload-campo.tsx, registro-exito.tsx
hooks/registration/          hook-use-registro-form.ts (react-hook-form + submit)
consts/registration/         const-limits.ts (5MB foto, 15MB audio, extensiones)
helpers/registration/        helper-file-validate.ts (tipo/peso)
```

## Indicaciones de implementación

1. Usar `react-hook-form` (librería obligatoria) con `useForm` + registro manual de los dos inputs de archivo, y validación por schema (zod o rules de RHF) para email, teléfono solo dígitos y año.
2. Validación de archivos en el cliente: extensión (foto JPG/PNG/WEBP; audio exclusivamente MP3) y peso (5 MB / 15 MB) con mensajes inline; deshabilitar el submit mientras haya archivos inválidos.
3. Enviar con `FormData`: construirlo en la action (no en el componente), usando `Blob` de los archivos y `JSON.stringify` para `redes`.
4. Feedback: `sonner` toast en éxito (“Postulación registrada con éxito…”) y en error (mostrar el `error` del backend 400). En 201, reemplazar el form por la vista de confirmación del prototipo (CheckCircle2 + copy).
5. Estado de carga en el botón (disabled + spinner) mientras se sube el multipart; puede ser lento por subida de archivos.
6. No exponer el JWT: este endpoint y radio son los únicos públicos sin auth; no requiere token.

## SEO (obligatorio)

- URL canónica: `/artistas/registro`.
- Metadatos en español orientados a intención: `title` = `Registro de Artistas — Postula tu canción | MBN Ecuador`; `description` = `Registra tu banda o proyecto musical en MBN Ecuador y postula tu nuevo sencillo al catálogo de artistas...`; keywords: registro artistas ecuador, postular canción, catálogo MBN.
- Un solo `<h1>` = `Registro de artistas` (según prototipo). Los labels de campos NO son headings.
- OG/Twitter card con imagen del formulario/branding; `robots: index, follow`.
- JSON-LD `WebPage` con `@type: "WebPage"` + breadcrumb `BreadcrumbList` (Inicio → Registro de Artistas).
- La página debe seguir indexable a pesar del formulario client-side: mantener el `<h1>` y la cabecera renderizados en servidor; el contenido clave no debe depender del envío del formulario.
