import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const stage = process.env.STAGE ?? '63';
const dir = `docs/screenshots/stage-${stage}`;
const baselineFile = 'docs/visual-baselines/manifest.json';
const reportFile = join(dir, 'visual-diff-report.md');

function manifest() {
  if (!existsSync(dir)) return {};
  const out = {};
  for (const name of readdirSync(dir)
    .filter((f) => f.endsWith('.png'))
    .sort()) {
    const buf = readFileSync(join(dir, name));
    out[name] = {
      bytes: buf.length,
      sha256: createHash('sha256').update(buf).digest('hex').slice(0, 16),
    };
  }
  return out;
}

const current = manifest();
if (!existsSync(baselineFile)) {
  mkdirSync('docs/visual-baselines', { recursive: true });
  writeFileSync(
    baselineFile,
    JSON.stringify({ createdAt: new Date().toISOString(), files: current }, null, 2) + '\n',
  );
  console.log(`visual-qa: wrote baseline ${baselineFile} (${Object.keys(current).length} shots)`);
  process.exit(0);
}
const baseline = JSON.parse(readFileSync(baselineFile, 'utf8')).files ?? {};
const rows = [];
const missing = [];
let changed = 0;
let unchanged = 0;
for (const [name, base] of Object.entries(baseline)) {
  if (!current[name]) {
    missing.push(name);
    rows.push(`| ${name} | missing | — | — | ❌ |`);
  } else if (current[name].sha256 !== base.sha256) {
    changed++;
    rows.push(`| ${name} | changed | ${base.bytes} | ${current[name].bytes} | review |`);
  } else {
    unchanged++;
    rows.push(`| ${name} | unchanged | ${base.bytes} | ${current[name].bytes} | ✅ |`);
  }
}
const added = Object.keys(current).filter((n) => !baseline[n]);
for (const name of added) rows.push(`| ${name} | new | — | ${current[name].bytes} | review |`);
writeFileSync(
  reportFile,
  `# Visual QA diff report (stage ${stage})\n\n` +
    `Baseline: \`${baselineFile}\`. Changed images are warnings for human review (not flaky red); only a missing baseline shot fails CI.\n\n` +
    `Summary: ${unchanged} unchanged, ${changed} changed, ${added.length} new, ${missing.length} missing.\n\n` +
    `| Shot | Status | Baseline bytes | Current bytes | Human review |\n|---|---|---|---|---|\n${rows.join('\n')}\n`,
);
console.log(
  `visual-qa: ${unchanged} unchanged, ${changed} changed, ${added.length} new, ${missing.length} missing -> ${reportFile}`,
);
if (missing.length > 0) {
  console.error(`visual-qa: missing baseline shots: ${missing.join(', ')}`);
  process.exit(1);
}
