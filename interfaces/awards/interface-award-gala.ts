export interface AwardGala {
  id: number;
  anio: number;
  alt: string;
  fotos: string[];
  link_album: string | null;
}

export interface AwardAnio {
  anio: number;
  slug: string;
}

export interface AwardGaleriaItem {
  id_edicion: number;
  anio: number;
  alt: string;
  foto: string;
  link_album: string | null;
}

export interface AwardGaleria {
  total_fotos: number;
  galeria: AwardGaleriaItem[];
}
