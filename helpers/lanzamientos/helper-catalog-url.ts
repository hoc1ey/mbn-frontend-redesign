import { DEFAULT_RELEASE_SORT } from "@/consts/lanzamientos/const-orden";

export interface CatalogListParams {
  page: number;
  anio?: string;
  orden: string;
}

export function buildCatalogUrl(
  basePath: string,
  params: CatalogListParams,
  overrides: Partial<CatalogListParams> = {},
): string {
  const merged: CatalogListParams = { ...params, ...overrides };
  const search = new URLSearchParams();

  if (merged.page > 1) search.set("page", String(merged.page));
  if (merged.anio && merged.anio !== "all") search.set("anio", merged.anio);
  if (merged.orden !== DEFAULT_RELEASE_SORT) search.set("orden", merged.orden);

  const query = search.toString();
  return query ? `${basePath}?${query}` : basePath;
}
