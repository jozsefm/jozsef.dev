import { test } from 'node:test';
import assert from 'node:assert/strict';
import { homeHeadline, articleHeadline, home as draw } from './headline.js';
import en from '../i18n/en.ts';
import hu from '../i18n/hu.ts';

const home = draw(en.site);

test('the homepage headline has no style attributes', () => {
  assert.ok(!home.html.includes(' style='));
  assert.match(home.css, /--k:/);
});

test('every moved style keeps a class on its element', () => {
  const used = new Set([...home.html.matchAll(/jz-v\d+/g)].map((m) => m[0]));
  const defined = new Set([...home.css.matchAll(/\.(jz-v\d+)\{/g)].map((m) => m[1]));
  assert.deepEqual([...used].sort(), [...defined].sort());
});

test('every width gets a drawing with all three buildings and their links', () => {
  const drawings = home.html.split('<svg').slice(1);
  assert.equal(drawings.length, 3);
  for (const d of drawings) {
    assert.match(d, /jz-live/);
    for (const word of ['fits', 'work,', 'proves']) assert.ok(d.includes(`>${word}<`), `${word} is drawn`);
    assert.ok((d.match(/jz-run\d/g) || []).length >= 2, 'both workflow links are drawn');
  }
});

test('a focus word that is not in the title is an error', () => {
  assert.throws(() => homeHeadline('Hello world', ['mars']), /not in the title/);
});

test('titles are escaped', () => {
  assert.ok(!articleHeadline('<img onerror=1> safe', ['safe']).includes('<img'));
});

test('a title of 90 characters still draws', () => {
  const title = 'A short guide to writing AI policy that engineers will actually read and then follow daily';
  assert.equal(title.length, 90);
  const html = articleHeadline(title, ['policy']);
  assert.ok(html.includes('<svg'));
  assert.ok(!/NaN|undefined|Infinity/.test(html));
});

// Hungarian: the slogan has its own key words, and its letters have to be in
// the kit's table of widths, or the blocks would not fit their words.
test('the Hungarian headline draws its three buildings, captions and labels', () => {
  const drawings = draw(hu.site).html.split('<svg').slice(1);
  assert.equal(drawings.length, 3);
  for (const d of drawings) {
    for (const word of ['illik', 'munkához,', 'bizonyít']) assert.ok(d.includes(`>${word}<`), `${word} is drawn`);
    assert.ok((d.match(/jz-run\d/g) || []).length >= 2, 'both workflow links are drawn');
    assert.ok(!/NaN|undefined|Infinity/.test(d));
  }
  for (const line of hu.site.story.flat()) assert.ok(drawings[0].includes(`>${line}<`), `"${line}" is drawn`);
  assert.ok(drawings[0].includes(`>${hu.site.labels.person}<`));
});

test('every language has the same number of entries in every list', () => {
  const shape = (v) => (Array.isArray(v) ? [v.length, v.map(shape)] : v && typeof v === 'object' ? Object.entries(v).map(([k, x]) => [k, shape(x)]) : typeof v);
  assert.deepEqual(shape(hu), shape(en));
});

test('the focus words of each language are in its slogan', () => {
  for (const { site } of [en, hu]) assert.doesNotThrow(() => homeHeadline(site.slogan, site.focus, site.story, site.labels));
});
