export const BOOKING_BASE_PATH = "/booking";

export interface BookingListUrlParams {
  page: number;
  genero: string;
  busqueda: string;
}

export function buildBookingUrl(
  params: BookingListUrlParams,
  overrides: Partial<BookingListUrlParams> = {},
): string {
  const merged: BookingListUrlParams = { ...params, ...overrides };
  const search = new URLSearchParams();

  if (merged.page > 1) search.set("page", String(merged.page));
  if (merged.genero && merged.genero !== "all") search.set("genero", merged.genero);
  if (merged.busqueda) search.set("busqueda", merged.busqueda);

  const query = search.toString();
  return query ? `${BOOKING_BASE_PATH}?${query}` : BOOKING_BASE_PATH;
}
