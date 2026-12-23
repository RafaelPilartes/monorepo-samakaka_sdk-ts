import { existsSync, globSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '../../..');
const REPOSITORY = 'https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/';
const FILE_IN_MAIN = `${REPOSITORY}blob/main/`;
const ISSUE_FORM = `${REPOSITORY}issues/new?template=`;

const documents = globSync(['*.md', 'docs/**/*.md', 'packages/*/*.md', '.github/**/*.{md,yml}'], {
  cwd: ROOT,
});

/** Where in the repository a link points to, or `null` when it leaves it. */
function findTarget(document: string, link: string): string | null {
  if (link.startsWith(FILE_IN_MAIN)) return link.slice(FILE_IN_MAIN.length);
  if (link.startsWith(ISSUE_FORM)) {
    return join('.github/ISSUE_TEMPLATE', link.slice(ISSUE_FORM.length));
  }
  return link.startsWith('https://') ? null : join(dirname(document), link);
}

it('finds the documents that people read first', () => {
  expect(documents).toEqual(
    expect.arrayContaining([
      'README.md',
      'CONTRIBUTING.md',
      'SECURITY.md',
      'packages/sdk/README.md',
    ]),
  );
});

it.each(documents)('%s only links to files that exist', (document) => {
  const text = readFileSync(join(ROOT, document), 'utf8');
  const links = [...text.matchAll(/\]\(([^)\s]+)\)/g)].map(([, link = '']) => link);
  const missing = links.filter((link) => {
    const target = findTarget(document, link);
    return target !== null && !existsSync(join(ROOT, target));
  });
  expect(missing).toEqual([]);
});
