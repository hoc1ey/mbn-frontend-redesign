import type { ReleaseItemType } from "@/interfaces/lanzamientos/interface-lanzamiento";

export function buildCatalogDetailUrl(
  tipo: ReleaseItemType,
  slug: string,
): string {
  return tipo === "nacional"
    ? `/artistas-nacionales/${slug}`
    : `/artistas-internacionales/${slug}`;
}
