/**
 * Did this rejection come from the prerender ending, rather than a real fault?
 *
 * Under Cache Components, anything correctly deferred to request time — a
 * `<Suspense>` boundary, a `use cache: private` scope, a `cookies()` read —
 * is abandoned when the static shell finishes generating. React rejects the
 * pending promise, which is expected and means the deferral WORKED.
 *
 * Without this check those rejections land in ordinary catch blocks and get
 * logged as errors on every build, burying the failures that matter.
 */
export function isPrerenderAbort(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;

  const digest = (error as { digest?: unknown }).digest;
  if (
    digest === "HANGING_PROMISE_REJECTION" ||
    digest === "NEXT_PRERENDER_INTERRUPTED"
  ) {
    return true;
  }

  const message = (error as { message?: unknown }).message;
  return (
    typeof message === "string" &&
    message.includes("rejects when the prerender is complete")
  );
}
