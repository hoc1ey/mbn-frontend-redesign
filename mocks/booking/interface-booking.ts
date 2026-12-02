export interface TrackPreview {
  title: string;
  audioUrl: string;
}

export interface BookingArtist {
  id: string;
  artist: string;
  genre: string;
  event: string;
  date: string;
  venue: string;
  image: string;
  whatsappMessage?: string;
  topTracks?: [TrackPreview, TrackPreview];
  bioHtml?: string;
}
