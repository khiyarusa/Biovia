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
const total = js.reduce((sum, f) => sum + gzipSync(readFileSync(f)).length, 0);
console.log(`JS gzip total: ${(total / 1024).toFixed(1)} KB across ${js.length} chunks`);
if (total > 300 * 1024)
  throw new Error('Initial JS bundle exceeds placeholder budget (300KB gzip including React)');
