import { existsSync, readFileSync } from 'node:fs';
const required = [
  'apps/desktop/src-tauri/tauri.conf.json',
  'apps/desktop/src-tauri/Cargo.toml',
  'apps/desktop/src-tauri/src/main.rs',
  'apps/desktop/src-tauri/build.rs',
  'apps/desktop/src-tauri/capabilities/default.json',
];
for (const path of required) {
  if (!existsSync(path)) throw new Error(`Missing Tauri file: ${path}`);
}
const conf = JSON.parse(readFileSync('apps/desktop/src-tauri/tauri.conf.json', 'utf8'));
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
if (conf.version !== pkg.version)
  throw new Error(`Version drift: tauri ${conf.version} vs package ${pkg.version}`);
if (!conf.productName || !conf.identifier)
  throw new Error('Tauri config missing productName or identifier');
console.log('Tauri scaffold check passed.');
