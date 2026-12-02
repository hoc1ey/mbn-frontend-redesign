import type { EventItem } from "@/interfaces/events/interface-event";

export type { EventItem };

export const EVENTS: EventItem[] = [
  {
    title: "Festival Marea Alta",
    date: "14 Nov 2026",
    venue: "Estadio Modelo · Guayaquil",
    lineup: "Tato Mena · Cordillera · Barrio Sur · Nocturna",
    image: "/assets/event-1.jpg",
    tag: "Festival",
  },
  {
    title: "Noche Wine Sessions",
    date: "28 Nov 2026",
    venue: "Teatro Centro Cívico · Quito",
    lineup: "Luz Andina · Mía Peralta",
    image: "/assets/event-2.jpg",
    tag: "Sold Out Risk",
  },
  {
    title: "Ruta Norte Tour",
    date: "12 Dic 2026",
    venue: "Plaza del Sol · Manta",
    lineup: "Tato Mena · Barrio Sur · Los Del Puerto",
    image: "/assets/event-1.jpg",
    tag: "On Sale",
  },
  {
    title: "Sesión Acústica MBN",
    date: "05 Mar 2027",
    venue: "Estudio Central · Cuenca",
    lineup: "Luz Andina · Equinoccio",
    image: "/assets/event-2.jpg",
    tag: "Intimate Show",
  },
];
