import type { Artist } from "./interface-artist";

export const NATIONAL_ARTISTS: Artist[] = [
  {
    id: "tato-mena",
    name: "Tato Mena",
    genre: "Rap",
    origin: "Guayaquil, Ecuador",
    image: "/assets/nat-1.jpg",
    year: 2026,
    featured: true,
    songTitle: "Callejón y Corona",
    releaseDate: "12 de Agosto, 2026",
    bioHtml: `
      <strong>Tato Mena</strong> es uno de los exponentes con mayor proyección en la escena urbana del país. 
      Su lírica retrata la cotidianidad del litoral ecuatoriano con arreglos contemporáneos y métricas agresivas.<br/><br/>
      Este lanzamiento marca el inicio de su ciclo promocional con <strong>MBN Records</strong>.
    `,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    youtubeId: "dQw4w9WgXcQ",
    spotifyEmbedUrl: "https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT",
    socials: {
      instagram: "https://instagram.com",
      youtube: "https://www.youtube.com/watch?v=nBo3x_bH5Ak&t=1s",
      facebook: "https://facebook.com",
      tiktok: "https://tiktok.com",
      spotifyUrl: "https://open.spotify.com",
    },
  },
  { name: "Luz Andina", genre: "Folk", origin: "Cuenca", image: "/assets/nat-2.jpg", year: 2024 },
  { name: "Cordillera", genre: "Rock", origin: "Quito", image: "/assets/nat-3.jpg", year: 2023 },
  { name: "Barrio Sur", genre: "Cumbia", origin: "Manta", image: "/assets/nat-4.jpg", year: 2025 },
  { name: "Mía Peralta", genre: "R&B", origin: "Ambato", image: "/assets/nat-5.jpg", year: 2026 },
  { name: "Los Del Puerto", genre: "Salsa", origin: "Esmeraldas", image: "/assets/nat-6.jpg", year: 2022 },
  { name: "Equinoccio", genre: "Rock Alternativo", origin: "Quito", image: "/assets/nat-7.jpg", year: 2025 },
  { name: "Río Negro", genre: "Metal Andino", origin: "Loja", image: "/assets/nat-8.jpg", year: 2023 },
  { name: "Costa Brava", genre: "Pop Rock", origin: "Salinas", image: "/assets/nat-9.jpg", year: 2026 },
];
