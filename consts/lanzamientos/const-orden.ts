export const RELEASE_SORT_OPTIONS = ["desc", "asc"] as const;
export type ReleaseSortOrder = (typeof RELEASE_SORT_OPTIONS)[number];

export const DEFAULT_RELEASE_SORT: ReleaseSortOrder = "desc";
