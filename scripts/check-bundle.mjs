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
const lazyPattern = /(Explore3D|SceneEngine|three|webgpu|bodyModel|materials)/;
const entry = js.filter((f) => !lazyPattern.test(f));
const lazy = js.filter((f) => lazyPattern.test(f));
const gz = (files) => files.reduce((sum, f) => sum + gzipSync(readFileSync(f)).length, 0);
const entrySize = gz(entry);
const lazySize = gz(lazy);
console.log(
  `Initial JS gzip: ${(entrySize / 1024).toFixed(1)} KB (${entry.length} chunks); lazy 3D chunk: ${(lazySize / 1024).toFixed(1)} KB (${lazy.length} chunks)`,
);
if (entrySize > 120 * 1024)
  throw new Error('Initial JS bundle exceeds 120KB gzip budget (entry only)');
if (lazySize > 1200 * 1024) throw new Error('Lazy 3D chunk exceeds 1200KB gzip budget');
