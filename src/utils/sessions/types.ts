/**
 * TIER 2 — per-visitor request context.
 *
 * Everything here is plain and serializable so it can be passed as an ARGUMENT
 * into cached scopes. It must never be read from inside one.
 */

/** Cookie names issued by proxy.ts. Kept short — they ride on every request. */
export const SESSION_COOKIE = "na_sid";

export type VisitorContext = {
  /** First-party session id, minted by proxy.ts on first request. */
  sessionId: string | null;
  /** PostHog distinct id, parsed from its own cookie. Null before ph loads. */
  distinctId: string | null;
  /** ISO 3166-1 alpha-2, from the CDN's geo header. Matches regions.countryCode. */
  geoCountry: string | null;
  /** Referring URL, when the browser sent one. */
  referrer: string | null;
  /** Campaign attribution from the entry URL, when present. */
  utm: {
    source: string | null;
    medium: string | null;
    campaign: string | null;
  };
};

/** A visitor we know nothing about — the correct default, never a throw. */
export const ANONYMOUS_VISITOR: VisitorContext = {
  sessionId: null,
  distinctId: null,
  geoCountry: null,
  referrer: null,
  utm: { source: null, medium: null, campaign: null },
};
