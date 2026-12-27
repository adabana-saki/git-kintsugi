#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { drawBowl, GLAZES } from './bowl.mjs';
import { digest } from './data.mjs';
import { gather } from './github.mjs';

const HELP = `git-kintsugi: a tea bowl for your year. Every long rest is mended in gold.

  node src/cli.mjs --user <login> [--out dist]

  --user    GitHub login (needs a token in GITHUB_TOKEN)
  --data    read days from a JSON file instead: [{"date":"2026-01-31","count":3}, ...]
  --name    the name written beside the bowl (default: the login)
  --lang    en or ja
  --seam    how many quiet days in a row break the bowl (7 to 90, default 14)
  --glaze   ${Object.keys(GLAZES).join(', ')} (default: from your top language)
  --out     folder for the picture (default: dist)`;
/** Reads the options and refuses the ones that make no sense, so a typo does not pass quietly. */
export function options(get) {
  const seam = get('seam') ? Number(get('seam')) : 14, glaze = get('glaze') || undefined, lang = get('lang') || 'en';
  if (!Number.isInteger(seam) || seam < 7 || seam > 90) throw new Error(`seam must be a whole number from 7 to 90, not "${get('seam')}"`);
  if (glaze && !Object.hasOwn(GLAZES, glaze)) throw new Error(`unknown glaze "${glaze}". Choose from: ${Object.keys(GLAZES).join(', ')}`);
  if (!['en', 'ja'].includes(lang)) throw new Error(`lang must be en or ja, not "${lang}"`);
  return { seam, glaze, name: get('name') || undefined, L: (en, ja) => (lang === 'ja' ? ja : en) };
}
async function main() {
  const e = process.env, arg = (k) => { const i = process.argv.indexOf('--' + k); return (i > 0 ? process.argv[i + 1] : undefined) || e['KINTSUGI_' + k.toUpperCase()] || undefined; };
  if (process.argv.includes('--help')) return console.log(HELP);
  const user = arg('user'), file = arg('data'), token = e.GITHUB_TOKEN, out = arg('out') || 'dist', opt = options(arg);
  if (!file && !(user && token)) throw new Error('give --user and a token in GITHUB_TOKEN, or --data <file>. See --help.');
  const D = file ? digest({ user: user || 'you', days: JSON.parse(readFileSync(file, 'utf8')) }) : await gather(user, token), svg = drawBowl(D, opt);
  mkdirSync(out, { recursive: true }); writeFileSync(join(out, 'kintsugi.svg'), svg); console.log(`${join(out, 'kintsugi.svg')}  ${Math.round(svg.length / 1024)} KB`);
}
if (process.argv[1]?.endsWith('cli.mjs')) main().catch((err) => { console.error('git-kintsugi: ' + err.message); process.exit(1); });
