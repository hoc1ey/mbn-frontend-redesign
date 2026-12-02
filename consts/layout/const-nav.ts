export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  isSpecial?: boolean;
}

export const INICIO_SUBITEMS: NavLink[] = [
  { label: "QUIENES SOMOS", href: "/quienes-somos" },
  { label: "PROYECTOS", href: "/proyectos" },
];

export const ARTISTAS_ITEMS: NavLink[] = [
  { label: "NACIONALES", href: "/artistas-nacionales" },
  { label: "INTERNACIONALES", href: "/artistas-internacionales" },
  { label: "REGISTRO ARTISTA CANCIÓN NUEVA", href: "/artistas/registro" },
];

export const MEDIA_ITEMS: NavLink[] = [
  { label: "MBN TV", href: "https://youtube.com", external: true },
  { label: "MBN RADIO", href: "/radio" },
  { label: "MBN NEWS EC", href: "/news" },
  { label: "MBN PODCAST", href: "https://youtube.com", external: true },
  {
    label: "MBN MUNDO HITS",
    href: "https://www.youtube.com/@mundohitsnebraska",
    external: true,
  },
];

export const BASE_SHOWS_ITEMS: NavLink[] = [
  { label: "PRODUCCIÓN EVENTOS", href: "/eventos", isSpecial: false },
];
