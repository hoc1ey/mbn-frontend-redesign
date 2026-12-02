import { toYoutubeId } from "@/helpers/lanzamientos/helper-artista-texto";

/**
 * Converts a gala `video_enlace` (YouTube watch / youtu.be / already-embed)
 * into a playable embed URL. Returns "" when the link is not convertible.
 */
export function buildVideoEmbedUrl(url?: string | null): string {
  if (!url) {
    return "";
  }
  if (url.includes("/embed/")) {
    return url;
  }
  const youtubeId = toYoutubeId(url);
  return youtubeId ? `https://www.youtube.com/embed/${youtubeId}` : "";
}
