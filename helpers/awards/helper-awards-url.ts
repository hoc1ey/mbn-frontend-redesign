interface BuildAwardsUrlParams {
  basePath: string;
  anio?: string | null;
}

/** Builds the /awards hub URL keeping the selected year (?anio=YYYY). */
export function buildAwardsUrl({ basePath, anio }: BuildAwardsUrlParams): string {
  if (!anio || anio === "all") {
    return basePath;
  }
  return `${basePath}?anio=${encodeURIComponent(anio)}`;
}
