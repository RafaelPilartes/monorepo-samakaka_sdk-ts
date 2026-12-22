/** Shared envelope of every dataset file. */
export interface Dataset<Item> {
  /** File name without extension. */
  dataset: string;
  /** ISO date (YYYY-MM-DD). */
  updatedOn: string;
  /** Ids of the entries in `meta/sources.json` that back this dataset. */
  sourceIds: string[];
  count: number;
  items: Item[];
}
