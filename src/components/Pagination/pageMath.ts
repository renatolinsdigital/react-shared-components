/** How many pages the items fill, the last one perhaps in part. */
export function countPages(totalItems: number, pageSize: number): number {
  return Math.max(0, Math.ceil(totalItems / Math.max(1, pageSize)));
}

/** The page nearest to `page` that exists. What is no number, such as a bad address, is page 1. */
export function nearestPage(page: number, pageCount: number): number {
  return Math.min(Math.max(1, Math.trunc(page) || 1), pageCount);
}

/** A run of up to `length` page numbers with `page` in the middle, or nearer an end of the list. */
export function pagesAround(page: number, pageCount: number, length: number): number[] {
  const shown = Math.min(Math.max(1, Math.floor(length)), pageCount);
  const centred = page - Math.floor((shown - 1) / 2);
  const first = Math.min(Math.max(1, centred), pageCount - shown + 1);
  return Array.from({ length: shown }, (_, index) => first + index);
}

/** The page a visitor typed, or `null` when it is not a whole number from 1 to `pageCount`. */
export function parsePage(text: string, pageCount: number): number | null {
  const typed = text.trim();
  if (!/^\d+$/.test(typed)) return null;
  const page = Number(typed);
  return page >= 1 && page <= pageCount ? page : null;
}
