/**
 * Cache tags used by every server-side API read.
 *
 * The external CRM invalidates them through `POST /api/revalidate`:
 *
 *   { "tags": ["lanzamientos", "noticias"] }
 *
 * Entity tags (`lanzamientos`, `booking`, `noticias`, ...) invalidate both the
 * listings and the detail entries. Section tags (`inicio:*`) are useful when a
 * single home block changes.
 */
export const CACHE_TAGS = {
  inicio: "inicio",
  menuEvento: "inicio:menu-evento",
  eventoEspecialCard: "inicio:evento-especial",
  mediosMbn: "inicio:medios-mbn",
  ultimosLanzamientos: "inicio:ultimos-lanzamientos",
  bookingPopular: "inicio:booking-popular",
  banners: "inicio:banners",
  ultimasNoticias: "inicio:ultimas-noticias",
  cartelera: "inicio:cartelera-recomendados",
  logosMarca: "inicio:logos-marca",
  patrocinadores: "inicio:patrocinadores",
  premiosAnios: "inicio:premios-anios",
  lanzamientos: "lanzamientos",
  lanzamientosNacionales: "lanzamientos:nacionales",
  lanzamientosInternacionales: "lanzamientos:internacionales",
  booking: "booking",
  bookingGeneros: "booking:generos",
  bookingListado: "booking:listado",
  noticias: "noticias",
  noticiasListado: "noticias:listado",
  noticiasComentarios: "noticias:comentarios",
  servicios: "servicios",
  eventos: "eventos",
  awards: "awards",
  awardsAnios: "awards:anios",
  awardsGaleria: "awards:galeria",
  eventoEspecial: "evento-especial",
  radio: "radio",
  proyectos: "proyectos",
  quienesSomos: "quienes-somos",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

export const CACHE_TAG_VALUES: readonly string[] = Object.values(CACHE_TAGS);

/** Detail caches also receive a granular tag: `lanzamiento:<slug>`, etc. */
export const CACHE_TAG_DETAIL_PREFIXES = [
  "lanzamiento:",
  "booking:",
  "noticia:",
  "award:",
] as const;

export const CACHE_TAG_ALIASES: Record<string, string> = {
  home: CACHE_TAGS.inicio,
  artistas: CACHE_TAGS.lanzamientos,
  news: CACHE_TAGS.noticias,
  comentarios: CACHE_TAGS.noticiasComentarios,
  premios: CACHE_TAGS.awards,
  media: CACHE_TAGS.mediosMbn,
  evento: CACHE_TAGS.eventos,
  shows: CACHE_TAGS.eventos,
  "mbn-awards": CACHE_TAGS.awards,
  "mbn-radio": CACHE_TAGS.radio,
  "mbn-news": CACHE_TAGS.noticias,
};

export function isKnownCacheTag(tag: string): boolean {
  if (CACHE_TAG_VALUES.includes(tag)) {
    return true;
  }

  return CACHE_TAG_DETAIL_PREFIXES.some(
    (prefix) => tag.startsWith(prefix) && tag.length > prefix.length,
  );
}

export function cacheTagLanzamiento(identificador: string): string {
  return `lanzamiento:${identificador}`;
}

export function cacheTagBooking(identificador: string): string {
  return `booking:${identificador}`;
}

export function cacheTagNoticia(identificador: string): string {
  return `noticia:${identificador}`;
}

export function cacheTagAward(identificador: string): string {
  return `award:${identificador}`;
}
