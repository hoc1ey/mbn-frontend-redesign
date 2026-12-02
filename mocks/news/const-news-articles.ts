import type { NewsArticle } from "./interface-news-article";

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "line-up-marea-alta-2026",
    title: "Cómo se armó el line-up de Marea Alta 2026",
    date: "18 Ago 2026", fechaIso: "2026-08-18",
    category: "Editorial",
    author: "Andrea Troya",
    commentsCount: 2,
    excerpt:
      "Seis meses de negociación, tres cancelaciones y un headliner confirmado a 48 horas del anuncio.",
    image: "/assets/news-1.jpg",
    extraImage: "/assets/news-2.jpg",
    contentHtml: `
      <p class="mb-5 leading-relaxed">
        El proceso detrás de la curaduría del festival más ambicioso de la temporada costera demandó más de <strong>seis meses de negociaciones continuas</strong>. Entre cambios de calendario, compromisos de giras y acuerdos logísticos entre sellos independientes y majors, la producción enfrentó un escenario cambiante hasta el último minuto.
      </p>

      <blockquote class="my-6 border-l-4 border-[#f51e45] pl-5 italic text-slate-ink/85 font-serif text-lg">
        "Lograr reunir en un mismo escenario a las bandas tradicionales con los exponentes más vanguardistas del beat urbano era un reto que parecía imposible, pero la respuesta del público confirmó que el circuito estaba listo."
      </blockquote>

      <p class="mb-5 leading-relaxed">
        La confirmación del artista principal a escasas <em>48 horas del lanzamiento formal</em> del afiche oficial supuso un despliegue técnico sin precedentes para el equipo de diseño y coordinación de prensa. Se coordinaron vuelos, riders técnicos para instrumentación análoga y sistemas de monitoreo específicos que elevaron el estándar de producción.
      </p>

      <p class="mb-5 pl-4 border-l-2 border-slate-ink/20 leading-relaxed text-slate-ink/75">
        <strong>Detalles técnicos de escenario:</strong> Se incorporó un sistema line-array calibrado para condiciones de humedad marina y tres consolas dedicadas para agilizar los cambios de banda a menos de 15 minutos entre acto y acto.
      </p>

      <p class="leading-relaxed">
        Las entradas continúan en su segunda etapa de venta a través de los canales oficiales de <strong>MBN Live</strong> y taquillas autorizadas en Guayaquil, Quito y Manta.
      </p>
    `,
  },
  {
    id: "la-radio-en-vivo-24-horas",
    title: "La radio en vivo: 24 horas dentro de la cabina",
    date: "11 Ago 2026", fechaIso: "2026-08-11",
    category: "Radio",
    author: "Carlos Morales",
    commentsCount: 0,
    excerpt:
      "Un turno completo con el equipo que sostiene la programación nocturna y sus rituales.",
    image: "/assets/news-2.jpg",
  },
  {
    id: "regreso-del-vinilo-escena-local",
    title: "El regreso del vinilo en la escena local",
    date: "02 Ago 2026", fechaIso: "2026-08-02",
    category: "Notas",
    author: "Martín Rivas",
    commentsCount: 0,
    excerpt:
      "Tres sellos independientes explican por qué volvieron a prensar discos en formato físico.",
    image: "/assets/news-3.jpg",
  },
  { id: "beat-urbano-callejero", title: "La evolución del beat urbano en el callejero local", date: "29 Jul 2026", fechaIso: "2026-07-29", category: "Editorial", excerpt: "Productores de la costa detallan los nuevos patrones rítmicos que dominan las listas.", image: "/assets/news-4.jpg" },
  { id: "voces-femeninas-folk", title: "Nuevas voces femeninas que revolucionan el folk", date: "14 Jul 2026", fechaIso: "2026-07-14", category: "Entrevistas", excerpt: "Un repaso detallado de las artistas que fusionan tradiciones andinas con producción electrónica.", image: "/assets/news-5.jpg" },
  { id: "infraestructura-sonido-festivales", title: "Infraestructura y sonido en festivales al aire libre", date: "02 Jul 2026", fechaIso: "2026-07-02", category: "Producción", excerpt: "Los desafíos acústicos que enfrentan los ingenieros de directo en grandes predios.", image: "/assets/news-6.jpg" },
  { id: "circuito-independiente-espacios", title: "El circuito independiente y sus espacios alternativos", date: "20 Jun 2026", fechaIso: "2026-06-20", category: "Notas", excerpt: "Por qué las salas de conciertos pequeñas están experimentando un renacimiento cultural.", image: "/assets/news-7.jpg" },
  { id: "sesiones-medianoche-cinta", title: "Sesiones de medianoche: grabaciones en cinta viva", date: "11 Jun 2026", fechaIso: "2026-06-11", category: "Radio", excerpt: "El proceso artesanal de grabar directo a cinta de dos pulgadas sin overdubs.", image: "/assets/news-8.jpg" },
  { id: "proyecciones-sonoras-temporada", title: "Proyecciones sonoras para el cierre de temporada", date: "01 Jun 2026", fechaIso: "2026-06-01", category: "Editorial", excerpt: "Una vista previa a los lanzamientos de otoño que definirán los premios anuales.", image: "/assets/news-9.jpg" },
];
