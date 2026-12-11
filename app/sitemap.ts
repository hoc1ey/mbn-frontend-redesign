import type { MetadataRoute } from "next";

import { SITE_URL } from "@/consts/site/const-site";

const STATIC_ROUTES = [
  "/",
  "/booking",
  "/news",
  "/eventos",
  "/evento-especial",
  "/awards",
  "/artistas-nacionales",
  "/artistas-internacionales",
  "/artistas/registro",
  "/medios/registro",
  "/servicios",
  "/radio",
  "/quienes-somos",
  "/proyectos",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
