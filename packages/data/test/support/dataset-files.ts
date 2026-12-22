import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

import type { Dataset } from '../../src';

const SOURCE_DIRECTORY = join(import.meta.dirname, '../../src');

interface CitingItem {
  legalBasis?: string | string[];
}

export interface DatasetFile {
  name: string;
  content: Dataset<CitingItem>;
}

/** The only data file without the shared envelope. */
const FILE_WITHOUT_ENVELOPE = 'expected-by-year';

/** Every enveloped data file on disk, so a new file is validated without being listed here. */
export const datasetFiles: DatasetFile[] = readdirSync(SOURCE_DIRECTORY, {
  recursive: true,
  encoding: 'utf8',
})
  .filter((path) => path.endsWith('.json'))
  .map((path) => ({
    name: basename(path, '.json'),
    content: JSON.parse(readFileSync(join(SOURCE_DIRECTORY, path), 'utf8')) as Dataset<CitingItem>,
  }))
  .filter(({ name }) => name !== FILE_WITHOUT_ENVELOPE);
