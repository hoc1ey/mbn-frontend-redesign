import type { Artist } from "./interface-artist";

export const INTERNATIONAL_ARTISTS: Artist[] = [
  {
    id: "adrian-vela",
    name: "Adrián Vela",
    genre: "Electronic",
    origin: "Madrid, ES",
    image: "/assets/intl-1.jpg",
    year: 2026,
    featured: true,
    songTitle: "Solar Eclipse",
    releaseDate: "05 de Septiembre, 2026",
    bioHtml: `
      El productor y DJ español <strong>Adrián Vela</strong> aterriza en el radar sudamericano tras su residencia en festivales europeos. 
      Su sonido combina bases de techno melódico con sintetizadores analógicos modulares.<br/><br/>
      Una pieza diseñada específicamente para pistas de baile de gran formato y escenarios abiertos.
    `,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    youtubeId: "dQw4w9WgXcQ",
    spotifyEmbedUrl: "https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT",
    socials: {
      instagram: "https://instagram.com",
      youtube: "https://youtube.com",
      spotifyUrl: "https://open.spotify.com",
    },
  },
  { name: "Camila Ruiz", genre: "Latin Pop", origin: "Miami, US", image: "/assets/intl-2.jpg", year: 2025 },
  { name: "El Bravo", genre: "Reggaetón", origin: "San Juan, PR", image: "/assets/intl-3.jpg", year: 2026 },
  { name: "Nocturna", genre: "Afro House", origin: "Lisboa, PT", image: "/assets/intl-4.jpg", year: 2024 },
  { name: "Selva Norte", genre: "Tropical Bass", origin: "CDMX, MX", image: "/assets/intl-5.jpg", year: 2025 },
  { name: "Kayro", genre: "Trap", origin: "Bogotá, CO", image: "/assets/intl-6.jpg", year: 2026 },
  { name: "Sintaxis Club", genre: "Techno", origin: "Berlín, DE", image: "/assets/intl-7.jpg", year: 2023 },
  { name: "Valeria Paz", genre: "Indie Pop", origin: "Buenos Aires, AR", image: "/assets/intl-8.jpg", year: 2025 },
  { name: "Ritmo Negro", genre: "House", origin: "Cali, CO", image: "/assets/intl-9.jpg", year: 2024 },
];
