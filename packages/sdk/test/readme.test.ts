import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

import { describe, expect, it } from 'vitest';

import * as sdk from '../src';

interface Example {
  code: string;
  answer: string;
}

const COMMENT = '// ';

function read(path: string): string {
  return readFileSync(new URL(path, import.meta.url), 'utf8');
}

/** Pairs each line of code with the comment that says what it gives, beside it or below. */
function readExamples(block: string): Example[] {
  const examples: Example[] = [];
  for (const line of block.split('\n')) {
    if (line === '' || line.startsWith('import ')) continue;
    const [code = '', comment = ''] = line.split(COMMENT);
    const last = examples.at(-1);
    if (code === '' && last) last.answer = comment;
    else examples.push({ code: code.trim(), answer: comment });
  }
  return examples;
}

/** Runs the code and gives its value; for a `const { name } = …`, the value of `name`. */
function run(code: string, context: object): unknown {
  const [, name] = /^const \{ (\w+) \} =/.exec(code) ?? [];
  return runInNewContext(name ? `var ${code.slice('const '.length)} ${name}` : code, context);
}

describe.each(['../README.md', '../../../README.md'])('%s', (path) => {
  const blocks = [...read(path).matchAll(/```ts\n(.*?)```/gs)].map(([, block = '']) => block);

  it.each(blocks)('has examples that give what they say:\n%s', (block) => {
    const context = { ...sdk };
    const examples = readExamples(block);
    expect(examples).not.toEqual([]);
    for (const { code, answer } of examples) {
      expect(answer, code).not.toBe('');
      const isShortened = answer.endsWith(', ... }');
      const expected: unknown = runInNewContext(`(${answer.replace(', ... }', ' }')})`);
      const result = JSON.parse(JSON.stringify(run(code, context))) as unknown;
      if (isShortened) expect(result, code).toMatchObject(expected as object);
      else expect(result, code).toEqual(expected);
    }
  });
});

it('the README of the package lists every function', () => {
  const [, table = ''] = /## What is included\n(.*?)\n## /s.exec(read('../README.md')) ?? [];
  const listed = [...table.matchAll(/`(\w+)`/g)].map(([, name]) => name);
  const functions = Object.entries(sdk).filter(([, value]) => typeof value === 'function');
  expect(listed.toSorted()).toEqual(functions.map(([name]) => name).toSorted());
});
