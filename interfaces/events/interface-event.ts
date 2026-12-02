export interface EventItem {
  title: string;
  date?: string;
  venue?: string;
  lineup: string;
  image: string;
  tag: string;
}

export interface SpecialEventItem {
  tag: string;
  title: string;
  date: string;
  location: string;
  description: string;
  mainPhoto: string;
  collagePhotos: string[];
  externalUrl?: string | null;
}
