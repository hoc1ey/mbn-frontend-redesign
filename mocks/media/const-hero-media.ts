export interface HeroMediaNetwork {
  name: string;
  tag: string;
  note: string;
  logo?: string;
  href?: string;
  streamUrl?: string;
  youtubeVideoId?: string;
}

export const HERO_MEDIA_CONFIG: {
  radio: HeroMediaNetwork;
  tv: HeroMediaNetwork;
  news: HeroMediaNetwork;
  booking: HeroMediaNetwork;
} = {
  radio: {
    name: "MBN Radio",
    tag: "En Vivo",
    note: "Señal continua 24/7 en alta fidelidad.",
    streamUrl: "https://stream.zeno.fm/f3wvbbqmdg8uv",
    logo: "/assets/logo-1.png",
  },
  tv: {
    name: "MBN TV",
    tag: "En Vivo / YouTube",
    note: "Entrevistas, conciertos y sesiones.",
    youtubeVideoId: "k2jjJxzyJdA",
  },
  news: {
    name: "MBN News",
    tag: "Editorial",
    note: "Revista digital y notas de prensa.",
    logo: "/assets/logo-8.png",
    href: "/news",
  },
  booking: {
    name: "MBN Booking",
    tag: "Representación",
    note: "Catálogo de talento ecuatoriano para eventos.",
    logo: "/assets/logo-5.png",
    href: "/booking",
  },
};
