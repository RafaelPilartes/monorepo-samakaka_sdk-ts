import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

import type { Dataset } from '@samakaka-sdk/data';

export const VECTORS_DIRECTORY = join(import.meta.dirname, '../../../test-vectors/vectors');

export interface TestVector {
  id: string;
  /** Arguments by parameter name. */
  input: Record<string, unknown>;
  /** Only the fields that matter; the comparison is partial. */
  expected: unknown;
  note?: string;
}

export interface VectorFile extends Dataset<TestVector> {
  function: string;
  schemaVersion: number;
}

export const vectorFiles = readdirSync(VECTORS_DIRECTORY).map((fileName) => ({
  name: basename(fileName, '.json'),
  content: JSON.parse(readFileSync(join(VECTORS_DIRECTORY, fileName), 'utf8')) as VectorFile,
}));
