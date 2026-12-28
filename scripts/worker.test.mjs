import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';

const lasting = 'public, max-age=31536000, immutable';
const env = (status) => ({
  ASSETS: { fetch: async () => new Response('x', { status, headers: { 'Cache-Control': lasting, 'X-Frame-Options': 'DENY' } }) },
});
const ask = (status) => worker.fetch(new Request('https://jozsef.dev/_astro/picture.avif'), env(status));

test('a missing file is not kept, and keeps the other headers', async () => {
  const answer = await ask(404);
  assert.equal(answer.status, 404);
  assert.equal(answer.headers.get('Cache-Control'), 'no-store');
  assert.equal(answer.headers.get('X-Frame-Options'), 'DENY');
});

test('a file that exists keeps its lifetime', async () => {
  const answer = await ask(200);
  assert.equal(answer.headers.get('Cache-Control'), lasting);
});
