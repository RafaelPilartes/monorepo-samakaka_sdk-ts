import { sources } from '@samakaka-sdk/data';
import { describe, expect, it } from 'vitest';

import * as sdk from '../src';
import { functionParameters } from './support/function-parameters';
import { type TestVector, vectorFiles } from './support/vector-files';

type PublicFunction = (...args: unknown[]) => unknown;

const publicFunctions = new Map(
  Object.entries<unknown>(sdk).filter(
    (entry): entry is [string, PublicFunction] => typeof entry[1] === 'function',
  ),
);
const knownSourceIds = new Set(sources.items.map(({ id }) => id));

function toKebabCase(name: string): string {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

function runVector(functionName: string, { input }: TestVector): unknown {
  const run = publicFunctions.get(functionName);
  const parameters = functionParameters[functionName];
  if (!run || !parameters) throw new Error(`Unknown function: ${functionName}`);

  const unknownNames = Object.keys(input).filter((name) => !parameters.includes(name));
  expect(unknownNames).toEqual([]);
  return run(...parameters.map((name) => input[name]));
}

function expectPartialMatch(actual: unknown, expected: unknown): void {
  if (typeof expected === 'object' && expected !== null) expect(actual).toMatchObject(expected);
  else expect(actual).toBe(expected);
}

it('every public function has a vector file', () => {
  const covered = vectorFiles.map(({ content }) => content.function);
  expect(covered.sort()).toEqual([...publicFunctions.keys()].sort());
});

describe.each(vectorFiles)('$name', ({ name, content }) => {
  it('has a valid envelope', () => {
    expect(content.dataset).toBe(name);
    expect(name).toBe(toKebabCase(content.function));
    expect(content.schemaVersion).toBe(1);
    expect(content.count).toBe(content.items.length);
    expect(new Set(content.items.map(({ id }) => id)).size).toBe(content.count);
    expect(content.sourceIds.filter((id) => !knownSourceIds.has(id))).toEqual([]);
  });

  it.each(content.items)('$id', (vector) => {
    expectPartialMatch(runVector(content.function, vector), vector.expected);
  });
});
