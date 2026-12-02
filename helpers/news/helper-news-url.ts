export const NEWS_BASE_PATH = "/news";

export interface NewsListUrlParams {
  page: number;
}

export function buildNewsUrl(
  params: NewsListUrlParams,
  overrides: Partial<NewsListUrlParams> = {},
): string {
  const merged: NewsListUrlParams = { ...params, ...overrides };
  const search = new URLSearchParams();

  if (merged.page > 1) search.set("page", String(merged.page));

  const query = search.toString();
  return query ? `${NEWS_BASE_PATH}?${query}` : NEWS_BASE_PATH;
}
