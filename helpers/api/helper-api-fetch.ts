import { API_URL } from "@/consts/api/const-api";

const REQUEST_TIMEOUT_MS = 15_000;

type QueryValue = string | number | boolean | null | undefined;

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiGet<T>(
  path: string,
  query?: Record<string, QueryValue>,
): Promise<T> {
  const url = buildUrl(path, query);
  const response = await fetch(url, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw await buildApiError(response);
  }

  return (await response.json()) as T;
}

export async function safeApiGet<T>(
  path: string,
  query?: Record<string, QueryValue>,
): Promise<T | null> {
  try {
    return await apiGet<T>(path, query);
  } catch {
    return null;
  }
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const url = buildUrl(path);
  const response = await fetch(url, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw await buildApiError(response);
  }

  return (await response.json()) as T;
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_URL}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === null || value === undefined || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

async function buildApiError(response: Response): Promise<ApiError> {
  let message = `API request failed with status ${response.status}`;

  try {
    const payload = (await response.json()) as {
      error?: unknown;
      message?: unknown;
    } | null;

    if (payload && typeof payload.error === "string" && payload.error.trim()) {
      message = payload.error;
    } else if (
      payload &&
      typeof payload.message === "string" &&
      payload.message.trim()
    ) {
      message = payload.message;
    }
  } catch {
    // The response body is not JSON; keep the generic message.
  }

  return new ApiError(response.status, message);
}
