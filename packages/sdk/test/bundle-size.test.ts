import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

import { build } from 'esbuild';
import { expect, it } from 'vitest';

const DIST_FOLDER = fileURLToPath(new URL('../dist/', import.meta.url));

/** The whole package takes about ten times more. */
const LARGEST_IMPORT_BYTES = 2_500;

/** What an app downloads when it only uses these functions. */
async function measureImport(names: string): Promise<number> {
  const { outputFiles } = await build({
    stdin: { contents: `export { ${names} } from './index.js';`, resolveDir: DIST_FOLDER },
    bundle: true,
    minify: true,
    format: 'esm',
    write: false,
  });
  return gzipSync(outputFiles[0]?.contents ?? '').byteLength;
}

it.each(['validateIban', 'calculateIrtGroupA', 'getProvince'])(
  'an app that only uses %s does not carry the other data',
  async (name) => {
    expect(await measureImport(name)).toBeLessThan(LARGEST_IMPORT_BYTES);
  },
);
