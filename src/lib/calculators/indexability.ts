/** Shared by calculator metadata, the sitemap and the methodology page.
 * Add an ID here to exclude a calculator while it is under review. */
export const NOINDEX_CALCULATOR_IDS: ReadonlySet<string> = new Set<string>();

export function isNoindexed(id: string): boolean {
  return NOINDEX_CALCULATOR_IDS.has(id);
}
