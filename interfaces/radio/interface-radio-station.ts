export interface RadioStation {
  id: string;
  name: string;
  image: string;
  alt: string;
  frequency?: string;
  description?: string;
  schedule?: string;
  streamUrl?: string;
  externalUrl?: string;
}

export interface RadioPageData {
  emisoras: RadioStation[];
  mundoHits: RadioStation | null;
}
