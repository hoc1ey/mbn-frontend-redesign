import {
  ARTISTAS_ITEMS,
  BASE_SHOWS_ITEMS,
  INICIO_SUBITEMS,
  MEDIA_ITEMS,
  type NavLink,
} from "@/consts/layout/const-nav";

export interface NavMenuSection {
  label: string;
  href?: string;
  external?: boolean;
  items?: NavLink[];
}

export function buildNavMenu(specialEvent: NavLink | null): NavMenuSection[] {
  const showsItems = specialEvent
    ? [specialEvent, ...BASE_SHOWS_ITEMS]
    : BASE_SHOWS_ITEMS;

  return [
    { label: "INICIO", href: "/", items: INICIO_SUBITEMS },
    { label: "CATÁLOGO ARTISTAS", items: ARTISTAS_ITEMS },
    { label: "BOOKING", href: "/booking" },
    { label: "MBN MEDIA", items: MEDIA_ITEMS },
    { label: "MBN SHOWS", items: showsItems },
    { label: "SERVICIOS", href: "/servicios" },
    { label: "MBN AWARDS", href: "/awards" },
    { label: "CONTÁCTANOS", href: "/#contacto", external: true },
  ];
}

export const FOOTER_COLUMNS: { title: string; links: NavLink[] }[] = [
  {
    title: "MBN Ecuador",
    links: [
      { label: "Quiénes somos", href: "/quienes-somos" },
      { label: "Proyectos", href: "/proyectos" },
      { label: "MBN Awards", href: "/awards" },
      { label: "MBN Shows", href: "/servicios" },
    ],
  },
  {
    title: "Artistas & Booking",
    links: [
      { label: "Catálogo Nacional", href: "/artistas-nacionales" },
      { label: "Catálogo Internacional", href: "/artistas-internacionales" },
      { label: "Registro de Artistas", href: "/artistas/registro" },
      { label: "Booking Ecuador", href: "/booking" },
    ],
  },
  {
    title: "MBN Media",
    links: [
      { label: "MBN TV", href: "https://youtube.com", external: true },
      { label: "MBN Radio", href: "/radio" },
      { label: "MBN News", href: "/news" },
      { label: "Cartelera Cultural", href: "/eventos" },
    ],
  },
];
