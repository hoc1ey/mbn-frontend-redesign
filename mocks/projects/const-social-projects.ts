import type { ProjectItem } from "@/mocks/projects/interface-project";

export const SOCIAL_PROJECTS: ProjectItem[] = [
  {
    id: "musica-en-comunidad",
    title: "Música en las Aulas y Barrios",
    category: "Social",
    year: "Programa Continuo",
    location: "Zonas Urbanas y Rurales",
    description:
      "Conciertos didácticos e incentivo formativo en colegios fiscales y casas comunales para alejar a jóvenes de la violencia.",
    image: "/assets/banner-2.jpg",
  },
  {
    id: "talleres-iniciacion-sonora",
    title: "Semilleros Sonoros MBN",
    category: "Social",
    year: "Temporada Vacacional",
    location: "Centros Culturales Barriales",
    description:
      "Donación y préstamo de instrumentos musicales junto a clínicas de práctica instrumental gratuitas para niños.",
    image: "/assets/event-1.jpg",
  },
  {
    id: "recitales-solidarios-cce",
    title: "Circuitos Acústicos Solidarios",
    category: "Social",
    year: "Anual",
    location: "Teatros Comunitarios",
    description:
      "Presentaciones benéficas para recaudación de fondos y víveres destinados a fundaciones de rescate infantil y animal.",
    image: "/assets/event-2.jpg",
  },
];
