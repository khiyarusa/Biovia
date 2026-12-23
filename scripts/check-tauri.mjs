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
const cargo = readFileSync('apps/desktop/src-tauri/Cargo.toml', 'utf8');
const cargoVersion = cargo.match(/^version\s*=\s*"([^"]+)"/m)?.[1];
if (conf.version !== pkg.version)
  throw new Error(`Version drift: tauri ${conf.version} vs package ${pkg.version}`);
if (cargoVersion !== pkg.version)
  throw new Error(`Version drift: cargo ${cargoVersion} vs package ${pkg.version}`);
if (!conf.productName || !conf.identifier)
  throw new Error('Tauri config missing productName or identifier');
for (const target of ['nsis', 'msi', 'dmg', 'appimage', 'deb']) {
  if (!conf.bundle?.targets?.includes(target))
    throw new Error(`Tauri bundle target missing: ${target}`);
}
for (const icon of conf.bundle?.icon ?? []) {
  if (!existsSync(`apps/desktop/src-tauri/${icon}`)) throw new Error(`Missing Tauri icon: ${icon}`);
}
for (const field of ['publisher', 'copyright', 'category', 'shortDescription', 'longDescription']) {
  if (!conf.bundle?.[field]) throw new Error(`Tauri bundle metadata missing: ${field}`);
}
console.log(
  `Tauri packaging check passed: version ${conf.version}, targets ${conf.bundle.targets.join(', ')}`,
);
