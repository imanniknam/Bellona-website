import type { Answer } from "../spokes";
import type { Locale } from "../types";

/**
 * Keeps the main pages short (owner, 2027-01): the first few questions of each page, without the extra paragraphs.
 * Tables, steps and links stay. The page and its FAQPage schema both read the trimmed list.
 */
export function trim<T extends Record<string, Record<Locale, Answer[]>>>(all: T, max: number): T {
  const cut = (list: Answer[]) => list.slice(0, max).map((x) => (x.details ? { ...x, details: x.details.filter((d) => d.kind !== "p") } : x));
  return Object.fromEntries(Object.entries(all).map(([key, v]) => [key, { fa: cut(v.fa), en: cut(v.en) }])) as T;
}
