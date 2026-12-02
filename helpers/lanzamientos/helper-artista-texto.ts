export function slugifyArtista(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function stripHtml(value: string): string {
  return value
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateText(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  const cut = value.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : maxLength).trimEnd()}...`;
}

export function toYoutubeId(url?: string): string {
  if (!url) return "";
  const match = url.match(/(?:v=|youtu\.be\/|\/embed\/)([\w-]{6,})/);
  return match ? match[1] : "";
}

const SPOTIFY_EMBED_TYPES = new Set([
  "track",
  "album",
  "playlist",
  "episode",
  "show",
  "artist",
]);

export function toSpotifyEmbedUrl(url?: string): string {
  if (!url) return "";

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return "";
  }

  if (!/(^|\.)open\.spotify\.com$/i.test(parsed.hostname)) return "";

  const segments = parsed.pathname.split("/").filter(Boolean);
  const start = segments[0]?.startsWith("intl-") ? 1 : 0;
  const first = segments[start]?.toLowerCase();

  if (first === "embed") {
    const type = segments[start + 1]?.toLowerCase();
    const id = segments[start + 2];
    return type && id && SPOTIFY_EMBED_TYPES.has(type)
      ? `https://open.spotify.com/embed/${type}/${id}`
      : "";
  }

  const id = segments[start + 1];
  return first && id && SPOTIFY_EMBED_TYPES.has(first)
    ? `https://open.spotify.com/embed/${first}/${id}`
    : "";
}
