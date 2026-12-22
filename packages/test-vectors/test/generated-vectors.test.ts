import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { expect, it } from 'vitest';

import { generateVectorFiles } from '../scripts/generated-vectors.ts';

const VECTORS_DIRECTORY = join(import.meta.dirname, '../vectors');

// If this fails, run `pnpm vectors:generate`.
it.each(generateVectorFiles())('$fileName is up to date with the data', ({ fileName, content }) => {
  expect(readFileSync(join(VECTORS_DIRECTORY, fileName), 'utf8')).toBe(content);
});
