import test from 'node:test';
import assert from 'node:assert/strict';
import { drawBowl, rests, glazeOf, GLAZES } from '../src/bowl.mjs';
import { digest } from '../src/data.mjs';
import { options } from '../src/cli.mjs';
import { PEOPLE, person } from '../scripts/sample.mjs';
const ja = (a, b) => b, days = (f, n = 365) => Array.from({ length: n }, (_, i) => ({ date: new Date(Date.parse('2025-12-28') + i * 864e5).toISOString().slice(0, 10), count: f(i) })), who = (f, n, more) => digest({ user: 'x', now: '2026-12-27T10:00:00Z', days: days(f, n), ...more });
function wellFormed(svg, what) {
  assert.match(svg, /^<svg xmlns=/, what); assert.doesNotMatch(svg, /NaN|undefined|Infinity|\[object|>null</, what); assert.doesNotMatch(svg, /<script|https?:\/\/(?!www\.w3\.org)/, what); const st = [];
  for (const m of svg.matchAll(/<(\/?)([a-zA-Z]+)((?:"[^"]*"|[^">])*?)(\/?)>/g)) { if (m[1]) assert.equal(st.pop(), m[2], what); else if (!m[4]) st.push(m[2]); } assert.deepEqual(st, [], what);
  const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); assert.equal(new Set(ids).size, ids.length, what + ': repeated id'); for (const m of svg.matchAll(/(?:href="#|url\(#)([^")]+)/g)) assert.ok(ids.includes(m[1]), `${what}: #${m[1]} is missing`); assert.ok(svg.length < 200_000, `${what} is ${svg.length} bytes`);
}
test('rests: long ones are seams, short ones only craze, and the time before the first commit is not a rest', () => {
  const r = rests(days((i) => +!(i < 50 || (i >= 100 && i < 120) || (i >= 200 && i < 206) || i === 300)));
  assert.equal(r.seams.length, 1); assert.deepEqual([r.seams[0].days, r.seams[0].from, r.seams[0].to, r.seams[0].open], [20, '2026-04-07', '2026-04-26', false]); assert.equal(r.craze.length, 1); assert.equal(r.craze[0].days, 6);
  assert.equal(rests(days((i) => +!(i >= 100 && i < 113))).seams.length, 0, '13 days do not break it'); assert.equal(rests(days((i) => +!(i >= 100 && i < 114))).seams.length, 1, '14 days do'); assert.equal(rests(days((i) => +!(i >= 100 && i < 113)), { seam: 10 }).seams.length, 1);
  const open = rests(days((i) => +(i < 300))); assert.equal(open.seams.length, 1); assert.ok(open.seams[0].open); assert.equal(open.seams[0].days, 65); assert.equal(open.seams[0].to, '2026-12-27');
  assert.deepEqual(rests(days(() => 0)), { seams: [], more: 0, craze: [] }); assert.deepEqual(rests(days(() => 3)).seams, []);
  const many = rests(days((i) => +(i % 30 < 14))); assert.equal(many.seams.length, 6); assert.ok(many.more >= 5); assert.deepEqual(many.seams.map((s) => s.at), [...many.seams.map((s) => s.at)].sort((a, b) => a - b), 'seams read left to right in time');
});
test('every bowl is a sound picture, in both languages', () => {
  const nasty = person('</title><script>x</script>', ['日本語', 'C++', '<b>'], [[100, 140]]), odd = { ...PEOPLE, nasty, nothing: who(() => 0), brandNew: who(() => 1, 1), oneDay: who((i) => +(i === 200)), daily: who(() => 900), noLangs: person('nolang', [], [[50, 90]]), twoDays: who(() => 1, 2), longName: person('a'.repeat(39), ['Go'], [[20, 40]]) };
  for (const [k, D] of Object.entries(odd)) for (const L of [undefined, ja]) { const svg = drawBowl(D, { L }); wellFormed(svg, k); assert.doesNotMatch(svg.replace(/<title>[^<]*<\/title>/, ''), /<script/, k); }
  for (const [k, D] of Object.entries(PEOPLE)) for (const L of [undefined, ja]) assert.doesNotMatch(drawBowl(D, { L }), /<text/, `${k}: our own words are outlines`);
});
test('the bowl says what happened', () => {
  const a = drawBowl(PEOPLE['moss-fern']); assert.match(a, /aria-label="A tea bowl for moss-fern: Broken 3 times\. Mended in gold\."/); assert.match(drawBowl(PEOPLE['teapot-dev']), /Not one crack this year/); assert.match(drawBowl(person('solo', ['Go'], [[100, 130]])), /Broken once/);
  assert.equal(drawBowl(PEOPLE.kettle), drawBowl(PEOPLE.kettle), 'the same year always makes the same bowl'); assert.notEqual(drawBowl(PEOPLE.kettle), drawBowl({ ...PEOPLE.kettle, user: 'kettle2' })); assert.notEqual(drawBowl(PEOPLE.kettle, { seam: 30 }), drawBowl(PEOPLE.kettle));
  assert.match(drawBowl(PEOPLE.yuzu, { L: ja }), /aria-label="yuzuの茶碗：1度割れて、金で継いだ。"/); assert.equal((drawBowl(PEOPLE.kettle).match(/class="sh"/g) ?? []).length, 6, 'six seams shimmer');
  assert.ok(!drawBowl(person('rested', ['Go'], [[340, 364]], { today: false })).includes('class="st"'), 'no steam after a long rest'); assert.ok(drawBowl(PEOPLE['moss-fern']).includes('class="st"'));
});
test('glazes and options', () => {
  assert.equal(glazeOf('TypeScript', 'x'), 'gosu'); assert.ok(GLAZES[glazeOf('Brainfuck', 'x')]); assert.equal(glazeOf(undefined, 'amy'), glazeOf(undefined, 'amy')); assert.equal(glazeOf('constructor', 'amy'), glazeOf('constructor', 'amy')); assert.ok(GLAZES[glazeOf('constructor', 'amy')]);
  const get = (o) => (k) => o[k]; assert.equal(options(get({})).seam, 14); assert.equal(options(get({ seam: '30', glaze: 'oribe', lang: 'ja' })).L('a', 'b'), 'b');
  for (const bad of [{ seam: '3' }, { seam: 'x' }, { seam: '14.5' }, { seam: '91' }, { glaze: 'gold' }, { glaze: 'constructor' }, { lang: 'fr' }]) assert.throws(() => options(get(bad)), /seam|glaze|lang/, JSON.stringify(bad));
  assert.notEqual(drawBowl(PEOPLE.yuzu, { glaze: 'tenmoku' }), drawBowl(PEOPLE.yuzu)); assert.match(drawBowl(PEOPLE.yuzu, { name: 'Yuzu & Co <3' }), /<svg/);
});
