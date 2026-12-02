import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS } from "@/consts/api/const-cache-tags";
import { safeApiGet } from "@/helpers/api/helper-api-fetch";
import type { BookingGeneroOption } from "@/interfaces/booking/interface-booking";

interface ApiGenero {
  title?: string;
  value?: string;
}

async function fetchGeneros(): Promise<BookingGeneroOption[]> {
  "use cache";
  cacheLife("max");
  cacheTag(CACHE_TAGS.booking, CACHE_TAGS.bookingGeneros);

  const data = await safeApiGet<ApiGenero[]>("/api/booking/generos");

  if (!Array.isArray(data)) {
    return [];
  }

  return data
    .filter((item) => item && item.title && item.value)
    .map((item) => ({
      title: String(item.title),
      value: String(item.value),
    }));
}

export async function actionGetGeneros(): Promise<BookingGeneroOption[]> {
  try {
    return await fetchGeneros();
  } catch {
    return [];
  }
}
