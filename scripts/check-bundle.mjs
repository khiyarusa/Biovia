import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const assets = walk('dist/assets');
const js = assets.filter((f) => f.endsWith('.js'));
const html = readFileSync('dist/index.html', 'utf8');
// Entry JS is exactly what index.html loads eagerly (scripts + modulepreloads).
const eagerRefs = [...html.matchAll(/(?:src|href)="\/assets\/([^"]+\.js)"/g)].map(
  (m) => `dist/assets/${m[1]}`,
);
const entry = js.filter((f) => eagerRefs.some((ref) => f === ref));
const lazy = js.filter((f) => !entry.includes(f));
const gz = (files) => files.reduce((sum, f) => sum + gzipSync(readFileSync(f)).length, 0);
const entrySize = gz(entry);
const lazySize = gz(lazy);
console.log(
  `Initial JS gzip: ${(entrySize / 1024).toFixed(1)} KB (${entry.length} entry chunks); lazy chunks: ${(lazySize / 1024).toFixed(1)} KB (${lazy.length} chunks)`,
);
if (!entry.length) throw new Error('Could not find entry JS in dist/index.html');
if (entrySize > 120 * 1024)
  throw new Error('Initial JS bundle exceeds 120KB gzip budget (entry only)');
if (lazySize > 1500 * 1024) throw new Error('Lazy chunks exceed 1500KB gzip budget');
