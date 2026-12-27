/** Invented people, for the gallery and the tests. */
import { rng } from '../src/draw.mjs';
import { digest } from '../src/data.mjs';
export function person(user, langs, gaps, { rate = 0.22, end = '2026-12-27', today = true } = {}) {
  const r = rng('sample' + user), last = Date.parse(end + 'T00:00:00Z');
  const days = Array.from({ length: 365 }, (_, i) => ({ date: new Date(last - (364 - i) * 864e5).toISOString().slice(0, 10), count: gaps.some(([a, b]) => i >= a && i <= b) || (r() < rate && !(today && i === 364)) ? 0 : Math.ceil(r(0, 9)) }));
  return digest({ user, now: end + 'T12:00:00Z', days, repos: langs.map((l, i) => ({ name: 'r' + i, lang: l, stars: 0, pushed: end + 'T00:00:00Z', created: '2024-01-01T00:00:00Z', langs: [[l, 100 - i * 25]] })) });
}
export const PEOPLE = { 'moss-fern': person('moss-fern', ['Rust', 'Python'], [[76, 107], [197, 214], [297, 330]]), 'octo-crafter': person('octo-crafter', ['TypeScript', 'JavaScript', 'CSS', 'HTML', 'Shell'], [[150, 288], [36, 56]]), 'teapot-dev': person('teapot-dev', ['Python', 'Go', 'Shell'], [], { rate: 0.12 }), kettle: person('kettle', ['Go', 'Ruby'], [[10, 30], [60, 80], [120, 150], [190, 230], [260, 280], [320, 342]]), 'night-owl': person('night-owl', ['C++', 'Lua'], [[100, 160]], { rate: 0.5 }), yuzu: person('yuzu', ['Swift', 'Kotlin', 'Dart'], [[220, 250]], { rate: 0.3 }) };
