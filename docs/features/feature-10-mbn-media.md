# Feature: MBN Media / Radio (Señal en vivo)

> **Data:** todo lo que necesita esta página ya existe en los mocks de `feature-02-home.md` (`mocks/media/const-hero-media.ts`) o es estático del prototipo; NO hay endpoint de API para esta página (no inventarlo).
> **Referencia visual obligatoria:** `../../../rhythm-and-sound-hub/src/routes/radio.tsx`.
> **Convenciones de código:** ver `AGENTS.md` de `mbn-frontend-redesign/`.

---

## Descripción

Página de la señal radial (fondo oscuro) con:

- **Tarjeta principal de radio en vivo**: imagen, nombre/frecuencia (“Señal Online 90.1 FM”), descripción editorial, tag “En Vivo” (rojo `#f51e45`) y player de stream (play/pause con `<audio>` en streaming).
- **Sección de estaciones afiliadas / programas**: “Mundo Hits” (con enlace a YouTube) y “HOT 106” (stream + horario “12 PM a 18 PM”).
- Enlaces a canales de MBN Media (TV/YouTube, Podcast) conforme al menú MBN MEDIA del nav (MBN TV y MBN PODCAST son enlaces externos a YouTube).

En el prototipo los streams de demo usan `soundhelix.com` como placeholder; el stream REAL de MBN Radio ya existe en los mocks: `heroMediaConfig.radio.streamUrl` = `https://stream.zeno.fm/f3wvbbqmdg8uv` — usar ese para la señal principal y confirmar con el equipo los de las estaciones secundarias.

## Rutas Next.js

- `app/radio/page.tsx` → `/radio` (Server Component; player como Client Component).

## Estructura de archivos

```
mocks/radio/             const-radio-stations.ts (estación principal + Mundo Hits + HOT 106; stream principal desde heroMediaConfig)
interfaces/radio/        interface-radio-station.ts
components/media/        radio-live-card.tsx, radio-player.tsx, radio-card-secundaria.tsx
hooks/media/             hook-use-stream.ts (play/pause con audio streaming)
```

## Indicaciones de implementación

1. Player de stream: `<audio>` con `preload="none"`; manejar estados loading/error del stream (mostrar spinner o mensaje “Señal no disponible” y toast `sonner` opcional). Solo un stream activo a la vez: al dar play a otra estación, pausar la anterior (compartir el hook o un singleton de audio).
2. La tarjeta viva principal replica `LiveRadioCard` del prototipo (tag, imagen con overlay, botón play redondo).
3. Los enlaces externos de YouTube con `target="_blank" rel="noopener noreferrer"`.
4. No usar los streams fake de SoundHelix salvo que el equipo lo pida: reemplazarlos por el `streamUrl` real o dejar placeholder deshabilitado.

## SEO (obligatorio)

- `title` = `MBN Radio 90.1 — Señal en Vivo | MBN Ecuador`; description con keywords: radio en vivo Ecuador, música nacional, MBN Radio 90.1; canonical `/radio`; OG/Twitter estándar con imagen de branding.
- Un solo `<h1>` = “MBN Radio”. Nombres de estaciones en `<h2>`.
- JSON-LD `RadioStation`/`RadioBroadcastService` (name, url) — el audio no es indexable; el contenido semántico de la página debe estar en SSR.
- El player es Client Component pero el texto descriptivo de cada estación sigue en el Server Component (contenido indexable).
