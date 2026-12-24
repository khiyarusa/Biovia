import { readFileSync } from 'node:fs';
import { checkPerfRecord, type PerfRecord } from '../src/features/quality/perfGate';

const file = process.argv[2] ?? 'docs/perf/stage-62.json';
const record = JSON.parse(readFileSync(file, 'utf8')) as PerfRecord;
const result = checkPerfRecord(record);
if (!result.ok) {
  console.error(`Perf gate FAILED for ${file}:`);
  for (const v of result.violations) console.error(` - ${v}`);
  process.exit(1);
}
console.log(`Perf gate passed for ${file}`);
for (const line of result.checked) console.log(` ✓ ${line}`);
