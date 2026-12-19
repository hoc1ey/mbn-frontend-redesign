import { timingSafeEqual } from "node:crypto";

import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

import {
  CACHE_TAG_ALIASES,
  CACHE_TAG_DETAIL_PREFIXES,
  CACHE_TAG_VALUES,
  isKnownCacheTag,
} from "@/consts/api/const-cache-tags";

const MAX_TAGS = 100;
const MAX_TAG_LENGTH = 256;

interface RevalidatePayload {
  tags?: unknown;
  tag?: unknown;
  secret?: unknown;
}

type AuthStatus = "ok" | "missing-secret" | "unauthorized";

/**
 * Cache revalidation webhook for the external CRM.
 *
 * POST /api/revalidate
 *   Header: x-revalidate-secret: <REVALIDATION_SECRET>
 *   Body:   { "tags": ["lanzamientos", "noticias"] }
 *
 * The secret is also accepted as `Authorization: Bearer <secret>` or as
 * `{ "secret": "<secret>", "tag": "..." }` in the JSON body.
 *
 * GET /api/revalidate?tags=lanzamientos,noticias
 *   Same secret header. Without tags it returns the tag registry.
 */
export async function POST(request: NextRequest) {
  let payload: RevalidatePayload = {};
  let parsed = true;

  try {
    const body: unknown = await request.json();

    if (body && typeof body === "object") {
      payload = body as RevalidatePayload;
    }
  } catch {
    parsed = false;
  }

  const auth = authorize(request, payload.secret);
  if (auth !== "ok") {
    return authError(auth);
  }

  if (!parsed) {
    return NextResponse.json(
      { error: "Invalid JSON body. Expected { \"tags\": [\"...\"] }." },
      { status: 400 },
    );
  }

  const { valid, unknown } = normalizeTags([payload.tags, payload.tag]);

  if (valid.length === 0) {
    return invalidTagsResponse(unknown);
  }

  return revalidate(valid, unknown);
}

export async function GET(request: NextRequest) {
  const auth = authorize(request);
  if (auth !== "ok") {
    return authError(auth);
  }

  const { searchParams } = request.nextUrl;
  const queryTags = [
    ...searchParams.getAll("tags").flatMap((value) => value.split(",")),
    ...searchParams.getAll("tag"),
  ];

  const { valid, unknown } = normalizeTags([queryTags]);

  if (valid.length === 0 && unknown.length === 0) {
    return NextResponse.json({
      revalidated: false,
      message:
        "Send tags via POST JSON { tags: [...] } or GET ?tags=a,b. Use the x-revalidate-secret header (or Authorization: Bearer).",
      tags: CACHE_TAG_VALUES,
      aliases: CACHE_TAG_ALIASES,
      detail_prefixes: CACHE_TAG_DETAIL_PREFIXES,
      now: Date.now(),
    });
  }

  if (valid.length === 0) {
    return invalidTagsResponse(unknown);
  }

  return revalidate(valid, unknown);
}

function authorize(request: NextRequest, bodySecret?: unknown): AuthStatus {
  const expected = process.env.REVALIDATION_SECRET?.trim();

  if (!expected) {
    return "missing-secret";
  }

  const headerSecret = request.headers.get("x-revalidate-secret")?.trim();
  const authorization = request.headers.get("authorization");
  const bearer =
    authorization?.toLowerCase().startsWith("bearer ")
      ? authorization.slice(7).trim()
      : null;
  const provided =
    headerSecret ||
    bearer ||
    (typeof bodySecret === "string" ? bodySecret.trim() : null);

  if (!provided) {
    return "unauthorized";
  }

  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  if (providedBuffer.length !== expectedBuffer.length) {
    return "unauthorized";
  }

  return timingSafeEqual(providedBuffer, expectedBuffer) ? "ok" : "unauthorized";
}

function authError(status: Exclude<AuthStatus, "ok">) {
  if (status === "missing-secret") {
    return NextResponse.json(
      { error: "REVALIDATION_SECRET is not configured on the server." },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { error: "Invalid or missing revalidation secret." },
    { status: 401 },
  );
}

function normalizeTags(inputs: unknown[]): {
  valid: string[];
  unknown: string[];
} {
  const valid = new Set<string>();
  const unknown = new Set<string>();

  for (const input of inputs) {
    for (const raw of flatten(input)) {
      const tag = raw.trim();

      if (!tag || tag.length > MAX_TAG_LENGTH) {
        continue;
      }

      const canonical = CACHE_TAG_ALIASES[tag] ?? tag;

      if (isKnownCacheTag(canonical)) {
        valid.add(canonical);
      } else {
        unknown.add(tag);
      }

      if (valid.size >= MAX_TAGS) {
        break;
      }
    }
  }

  return { valid: Array.from(valid), unknown: Array.from(unknown) };
}

function flatten(value: unknown): string[] {
  if (typeof value === "string") {
    return value.split(",");
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => flatten(item));
  }

  return [];
}

function invalidTagsResponse(unknown: string[]) {
  return NextResponse.json(
    {
      error: "No valid cache tags were provided.",
      unknown_tags: unknown,
      valid_tags: CACHE_TAG_VALUES,
      detail_prefixes: CACHE_TAG_DETAIL_PREFIXES,
      now: Date.now(),
    },
    { status: 400 },
  );
}

function revalidate(tags: string[], unknown: string[]) {
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return NextResponse.json({
    revalidated: true,
    tags,
    unknown_tags: unknown,
    now: Date.now(),
  });
}
