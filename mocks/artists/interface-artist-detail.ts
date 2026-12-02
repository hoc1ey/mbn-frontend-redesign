import type { ArtistSocials } from "./interface-artist";

export interface ArtistDetailData {
  id: string;
  name: string;
  songTitle: string;
  type: "Nacional" | "Internacional";
  year: number;
  releaseDate: string;
  genre: string;
  origin: string;
  image: string;
  bioHtml: string;
  audioUrl?: string;
  youtubeId?: string;
  spotifyEmbedUrl?: string;
  socials: ArtistSocials;
}
