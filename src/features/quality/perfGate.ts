import { V2_TIER_BUDGETS, type TierBudget } from '@/features/quality/budgets';
import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

export interface PerfSceneRecord {
  quality: QualityTier;
  dclMs: number | null;
  heapMb: number | null;
  diagnostics: string;
}

export interface PerfRecord {
  bundle: { entryJsKb: number; lazyJsKb: number; cssKb: number };
  scenes: PerfSceneRecord[];
}

export interface PerfGateResult {
  ok: boolean;
  violations: string[];
  checked: string[];
}

/** Parse the diagnostics string emitted by Explore3D perf panel. */
export function parseDiagnostics(text: string): {
  triangles: number;
  drawCalls: number;
} | null {
  const t = /PerformanceTriangles:\s*(\d+)/.exec(text);
  const d = /Draw calls:\s*(\d+)/.exec(text);
  if (!t || !d) return null;
  return { triangles: Number(t[1]), drawCalls: Number(d[1]) };
}

/**
 * Deterministic CI perf gate over recorded weak-profile measurements.
 * Checks startup (DCL), JS heap, draw calls and triangles against the
 * per-tier budgets-v2 table, plus the entry bundle ceiling.
 */
export function checkPerfRecord(record: PerfRecord, entryBudgetKb = 145): PerfGateResult {
  const violations: string[] = [];
  const checked: string[] = [];
  if (record.bundle.entryJsKb > entryBudgetKb)
    violations.push(`entryJsKb ${record.bundle.entryJsKb} > ${entryBudgetKb}`);
  checked.push(`entryJsKb ${record.bundle.entryJsKb} <= ${entryBudgetKb}`);
  if (record.scenes.length === 0) violations.push('no scenes measured');
  for (const scene of record.scenes) {
    const b: TierBudget = V2_TIER_BUDGETS[scene.quality];
    const preset = QUALITY_PRESETS[scene.quality];
    if (scene.dclMs !== null && scene.dclMs > b.startupMs)
      violations.push(`${scene.quality} dclMs ${scene.dclMs} > ${b.startupMs}`);
    if (scene.heapMb !== null && scene.heapMb > b.heapMb)
      violations.push(`${scene.quality} heapMb ${scene.heapMb} > ${b.heapMb}`);
    const parsed = parseDiagnostics(scene.diagnostics);
    if (!parsed) {
      violations.push(`${scene.quality} missing scene diagnostics`);
      continue;
    }
    if (parsed.drawCalls > b.drawCalls)
      violations.push(`${scene.quality} drawCalls ${parsed.drawCalls} > ${b.drawCalls}`);
    if (parsed.triangles > b.triangles)
      violations.push(`${scene.quality} triangles ${parsed.triangles} > ${b.triangles}`);
    if (preset.maxInstances <= 0) violations.push(`${scene.quality} invalid preset`);
    checked.push(
      `${scene.quality}: ${parsed.triangles} tris/${parsed.drawCalls} draws within ${b.triangles}/${b.drawCalls}, dcl ${scene.dclMs}<=${b.startupMs} ms, heap ${scene.heapMb}<=${b.heapMb} MB`,
    );
  }
  return { ok: violations.length === 0, violations, checked };
}
