export interface DatasetMeta {
  /** ISO date (YYYY-MM-DD). */
  updatedOn: string;
  sourceIds: string[];
}

/** Answer to something that was sent, which has no sources to show. */
export interface ApiReceipt<Data> {
  data: Data;
}

export interface ApiResponse<Data, Meta = DatasetMeta> extends ApiReceipt<Data> {
  meta: Meta;
}
