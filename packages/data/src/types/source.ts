export const SOURCE_KINDS = [
  'constitution',
  'law',
  'presidential-decree',
  'resolution',
  'rectification',
  'notice',
  'official-page',
  'standard',
] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];

export interface Source {
  id: string;
  title: string;
  kind: SourceKind;
  issuer: string;
  publishedOn: string | null;
  /** Reference in the official gazette (Diário da República). */
  gazette: string | null;
  url: string | null;
  accessedOn: string;
  notes: string;
}
