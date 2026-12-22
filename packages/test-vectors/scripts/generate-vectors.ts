import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { generateVectorFiles } from './generated-vectors.ts';

const VECTORS_DIRECTORY = join(import.meta.dirname, '../vectors');

for (const { fileName, content } of generateVectorFiles()) {
  writeFileSync(join(VECTORS_DIRECTORY, fileName), content);
}
