export interface ArtistSocials {
  instagram?: string;
  youtube?: string;
  facebook?: string;
  tiktok?: string;
  spotifyUrl?: string;
}

export interface Artist {
  id?: string;
  name: string;
  genre: string;
  origin: string;
  image: string;
  year?: number;
  featured?: boolean;
  songTitle?: string;
  releaseDate?: string;
  bioHtml?: string;
  audioUrl?: string;
  youtubeId?: string;
  spotifyEmbedUrl?: string;
  socials?: ArtistSocials;
}
