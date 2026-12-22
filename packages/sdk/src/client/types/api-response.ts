export interface DatasetMeta {
  /** ISO date (YYYY-MM-DD). */
  updatedOn: string;
  sourceIds: string[];
}

export interface ApiResponse<Data> {
  data: Data;
  meta: DatasetMeta;
}
