/**
 * Per-visitor request context.
 *
 * INVARIANT: no `data/queries/**\/*.get.ts` fetcher may import this module.
 * `cookies()` and `headers()` cannot be read inside a `use cache` scope; doing
 * so fails at build with a 50s cache-fill timeout rather than a clear error.
 * Read the context here, once, then pass the resulting plain object down as an
 * argument.
 *
 * `React.cache` dedupes this within a single request. It is deliberately NOT
 * `use cache` — this data is per-visitor and must never be stored.
 */
import { isPrerenderAbort } from "@/utils/is-prerender-abort";
import { cookies, headers } from "next/headers";
import { cache } from "react";
import {
  ANONYMOUS_VISITOR,
  SESSION_COOKIE,
  type VisitorContext,
} from "./types";

/**
 * Read the PostHog distinct_id out of its browser cookie. The cookie value is
 * a URL-encoded JSON blob, not a bare id — reading it raw yields the whole
 * object and silently poisons any downstream flag lookup.
 */
export function readDistinctId(value: string | undefined): string | null {
  if (!value) return null;

  try {
    const parsed = JSON.parse(decodeURIComponent(value)) as {
      distinct_id?: string;
    };
    return typeof parsed.distinct_id === "string" ? parsed.distinct_id : null;
  } catch {
    return null;
  }
}

/**
 * Everything we know about the current visitor, read once per request.
 *
 * Degrades to ANONYMOUS_VISITOR rather than throwing: a personalization signal
 * being unavailable must never break a page render.
 */
export const getVisitorContext = cache(async (): Promise<VisitorContext> => {
  try {
    const [cookieStore, headerStore] = await Promise.all([
      cookies(),
      headers(),
    ]);

    const phToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
    const phCookie = phToken
      ? cookieStore.get(`ph_${phToken}_posthog`)?.value
      : undefined;

    return {
      sessionId: cookieStore.get(SESSION_COOKIE)?.value ?? null,
      distinctId: readDistinctId(phCookie),
      geoCountry:
        headerStore.get("x-vercel-ip-country") ??
        headerStore.get("cf-ipcountry") ??
        null,
      referrer: headerStore.get("referer"),
      utm: {
        source: cookieStore.get("na_utm_source")?.value ?? null,
        medium: cookieStore.get("na_utm_medium")?.value ?? null,
        campaign: cookieStore.get("na_utm_campaign")?.value ?? null,
      },
    };
  } catch (error) {
    // A prerender ending is not a failure — it means this correctly deferred
    // to request time and the static shell finished without it.
    if (!isPrerenderAbort(error)) {
      console.error("[context] getVisitorContext failed:", error);
    }
    return ANONYMOUS_VISITOR;
  }
});
