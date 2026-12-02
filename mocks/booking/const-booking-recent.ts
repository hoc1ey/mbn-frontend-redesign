import type { BookingArtist } from "./interface-booking";

export const BOOKINGS_RECENT: BookingArtist[] = [
  {
    id: "tato-mena",
    artist: "Tato Mena",
    genre: "Rap",
    event: "Ruta Urbana Fest",
    date: "12 Dic 2026",
    venue: "Plaza del Sol · Manta",
    image: "/assets/book-1.jpg",
    whatsappMessage:
      "Hola MBN Booking, me interesa solicitar disponibilidad y cotización para contratar a Tato Mena.",
    topTracks: [
      {
        title: "01. Callejón y Corona",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      },
      {
        title: "02. Marea Baja (En Vivo)",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      },
    ],
    bioHtml: `
      <p class="mb-4"><strong>Tato Mena</strong> es una de las voces más sólidas del hip-hop ecuatoriano actual. Con una propuesta que combina el sonido clásico del boom-bap con líricas crudas y directas sobre la vida en el puerto, ha conquistado escenarios tanto en festivales masivos como en circuitos independientes.</p>
      <p class="mb-4"><em>"La música no solo se canta, se defiende en la tarima"</em>, destaca el artista al describir su formato de presentación en directo, el cual puede adaptarse tanto a set de <strong>Sound System con DJ</strong> como a <strong>Banda Completa</strong> con instrumentación en vivo.</p>
      <p>Disponible para festivales nacionales, eventos corporativos temáticos y presentaciones en foros culturales.</p>
    `,
  },
  { id: "luz-andina", artist: "Luz Andina", genre: "Folk", event: "Noche de Cuerdas", date: "28 Nov 2026", venue: "Teatro Pumapungo · Cuenca", image: "/assets/book-2.jpg" },
  { id: "cordillera", artist: "Cordillera", genre: "Rock", event: "Rock en el Volcán", date: "16 Ene 2027", venue: "Ágora CCE · Quito", image: "/assets/book-3.jpg" },
  { id: "barrio-sur", artist: "Barrio Sur", genre: "Cumbia", event: "Festival de la Costa", date: "05 Feb 2027", venue: "Explanada MAAC · Guayaquil", image: "/assets/book-4.jpg" },
  { id: "mia-peralta", artist: "Mía Peralta", genre: "R&B", event: "Sesión Acústica Sunset", date: "22 Feb 2027", venue: "Quinta de Juan León Mera · Ambato", image: "/assets/book-5.jpg" },
  { id: "los-del-puerto", artist: "Los Del Puerto", genre: "Salsa", event: "Carnaval Verde & Mar", date: "02 Mar 2027", venue: "Malecón Las Palmas · Esmeraldas", image: "/assets/book-6.jpg" },
  { id: "equinoccio", artist: "Equinoccio", genre: "Rock Alternativo", event: "Circuito Pichincha", date: "18 Mar 2027", venue: "Teatro México · Quito", image: "/assets/book-7.jpg" },
  { id: "rio-negro", artist: "Río Negro", genre: "Metal Andino", event: "Encuentro de las Artes", date: "04 Abr 2027", venue: "Teatro Benjamín Carrión · Loja", image: "/assets/book-8.jpg" },
  { id: "costa-brava", artist: "Costa Brava", genre: "Pop Rock", event: "Fiesta de la Península", date: "19 Abr 2027", venue: "Chipipe Beach · Salinas", image: "/assets/book-9.jpg" },
];
