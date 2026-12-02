import type { RadioStation } from "@/interfaces/radio/interface-radio-station";
import { HERO_MEDIA_CONFIG } from "@/mocks/media/const-hero-media";

export const MAIN_RADIO_STATION: RadioStation = {
  id: "mbn-radio-principal",
  name: "MBN Radio",
  frequency: "Señal Online 90.1 FM",
  description:
    "La señal principal con los mejores éxitos nacionales, estrenos mundiales y entrevistas en cabina. Conectando al país a través de la mejor música continua.",
  image: "/assets/radio-main.jpg",
  alt: "Cabina de radio de MBN Radio transmitiendo en vivo",
  streamUrl: HERO_MEDIA_CONFIG.radio.streamUrl,
};

export const MUNDO_HITS_STATION: RadioStation = {
  id: "mundo-hits",
  name: "Mundo Hits",
  image: "/assets/radio-mundo-hits.jpg",
  alt: "Estudio de Mundo Hits durante una transmisión",
  externalUrl: "https://youtube.com",
};

export const HOT_106_STATION: RadioStation = {
  id: "hot-106",
  name: "HOT 106",
  schedule: "Emisión de 12 PM a 18 PM",
  image: "/assets/radio-hot106.jpg",
  alt: "Estudio de HOT 106",
};
