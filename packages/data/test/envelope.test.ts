import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { SOURCE_KINDS, expectedHolidaysByYear, sources } from '../src';
import { datasetFiles } from './support/dataset-files';

const knownSourceIds = new Set(sources.items.map(({ id }) => id));

function isIsoDate(value: string): boolean {
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

describe('dataset files', () => {
  it('finds the 15 enveloped files', () => {
    expect(datasetFiles).toHaveLength(15);
  });

  it.each(datasetFiles)('$name has a valid envelope', ({ name, content }) => {
    expect(content.dataset).toBe(name);
    expect(content.count).toBe(content.items.length);
    expect(content.updatedOn).toSatisfy(isIsoDate);
    expect(content.sourceIds.filter((id) => !knownSourceIds.has(id))).toEqual([]);
  });

  it.each(datasetFiles)('$name cites only the sources in its envelope', ({ content }) => {
    const cited = content.items.flatMap(({ legalBasis = [] }) => legalBasis);
    expect(cited.filter((id) => !content.sourceIds.includes(id))).toEqual([]);
    expect(cited.filter((id) => !knownSourceIds.has(id))).toEqual([]);
  });

  it('expected-by-year has a note and years instead of the envelope', () => {
    expect(Object.keys(expectedHolidaysByYear)).toEqual(['note', 'years']);
  });
});

describe('sources', () => {
  it('has unique ids', () => {
    expect(knownSourceIds.size).toBe(sources.items.length);
  });

  it('has a known kind in every source', () => {
    const withoutKind = sources.items.filter(({ kind }) => !SOURCE_KINDS.includes(kind));
    expect(withoutKind.map(({ id }) => id)).toEqual([]);
  });

  it.each([
    ['Constituição', 'constitution'],
    ['Lei', 'law'],
    ['Decreto Presidencial', 'presidential-decree'],
    ['Resolução', 'resolution'],
    ['Rectificação', 'rectification'],
    ['Aviso', 'notice'],
  ])('calls a document a %s only when it is one', (name, kind) => {
    const named = sources.items.filter(({ title }) => title.startsWith(`${name} `));
    expect(named).not.toEqual([]);
    expect(sources.items.filter((source) => source.kind === kind)).toEqual(named);
  });

  it('has the same ids and titles in sources.md', () => {
    const table = readFileSync(new URL('../sources.md', import.meta.url), 'utf8');
    const rows = [...table.matchAll(/^\| `(.+?)` \| (.+?) \|/gm)].map(([, id, title]) => [
      id,
      title,
    ]);
    expect(rows).toEqual(sources.items.map(({ id, title }) => [id, title]));
  });

  it('is fully used by the datasets', () => {
    const usedSourceIds = new Set(datasetFiles.flatMap(({ content }) => content.sourceIds));
    expect([...knownSourceIds].filter((id) => !usedSourceIds.has(id))).toEqual([]);
  });
});
