import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headline, home } from './headline.js';

test('the homepage headline has no style attributes', () => {
  assert.ok(!home.html.includes(' style='));
  assert.match(home.css, /--k:/);
});

test('every moved style keeps a class on its element', () => {
  const used = new Set([...home.html.matchAll(/jz-v\d+/g)].map((m) => m[0]));
  const defined = new Set([...home.css.matchAll(/\.(jz-v\d+)\{/g)].map((m) => m[1]));
  assert.deepEqual([...used].sort(), [...defined].sort());
});

test('a focus word that is not in the title is an error', () => {
  assert.throws(() => headline('Hello world', ['mars']), /not in the title/);
});

test('titles are escaped', () => {
  assert.ok(!headline('<img onerror=1> safe', ['safe']).html.includes('<img'));
});
