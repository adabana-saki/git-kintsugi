// Draws the bowls in the README and on the page from invented people.
import { mkdirSync, writeFileSync } from 'node:fs';
import { PEOPLE } from './sample.mjs';
import { drawBowl } from '../src/bowl.mjs';
mkdirSync('gallery', { recursive: true });
for (const [k, D] of Object.entries(PEOPLE)) writeFileSync(`gallery/${k}.svg`, drawBowl(D));
writeFileSync('gallery/ja.svg', drawBowl(PEOPLE['moss-fern'], { L: (a, b) => b }));
