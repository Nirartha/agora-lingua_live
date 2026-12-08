import type { Caption } from "./transcripts";

/** Keep a small recent mobile window; the host archive still keeps all text. */
export function mobileCaptionWindow(items: Caption[], limit = 5) {
  const latest = items.at(-1);
  const pending = latest && !latest.final ? latest : undefined;
  const recent = pending ? items.slice(0, -1).slice(-limit) : items.slice(-limit);
  return { recent, pending };
}
