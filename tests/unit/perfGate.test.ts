import { describe, expect, it } from 'vitest';
import { checkPerfRecord, parseDiagnostics, type PerfRecord } from '@/features/quality/perfGate';
import { V2_TIER_BUDGETS } from '@/features/quality/budgets';

const good: PerfRecord = {
  bundle: { entryJsKb: 113.5, lazyJsKb: 477.3, cssKb: 6.2 },
  scenes: [
    {
      quality: 'potato',
      dclMs: 400,
      heapMb: 20,
      diagnostics: 'PerformanceTriangles: 14540 · Draw calls: 26 · FPS: 7 · Tier: potato',
    },
    {
      quality: 'high',
      dclMs: 300,
      heapMb: 40,
      diagnostics: 'PerformanceTriangles: 57572 · Draw calls: 104 · FPS: 1 · Tier: high',
    },
  ],
};

describe('perf gate (stage 63)', () => {
  it('passes the recorded weak-profile stage-62 measurements', () => {
    const result = checkPerfRecord(good);
    expect(result.ok).toBe(true);
    expect(result.violations).toEqual([]);
    expect(result.checked.length).toBeGreaterThan(2);
  });

  it('fails when a budget is deliberately broken (draw calls/triangles/dcl/heap/bundle)', () => {
    const broken: PerfRecord = {
      bundle: { entryJsKb: 999, lazyJsKb: 477, cssKb: 6 },
      scenes: [
        {
          quality: 'potato',
          dclMs: 99999,
          heapMb: 999,
          diagnostics: `PerformanceTriangles: ${V2_TIER_BUDGETS.potato.triangles + 1} · Draw calls: ${V2_TIER_BUDGETS.potato.drawCalls + 1}`,
        },
      ],
    };
    const result = checkPerfRecord(broken);
    expect(result.ok).toBe(false);
    expect(result.violations.join('\n')).toMatch(/entryJsKb/);
    expect(result.violations.join('\n')).toMatch(/dclMs/);
    expect(result.violations.join('\n')).toMatch(/heapMb/);
    expect(result.violations.join('\n')).toMatch(/drawCalls/);
    expect(result.violations.join('\n')).toMatch(/triangles/);
  });

  it('rejects missing diagnostics and parses valid diagnostics', () => {
    expect(parseDiagnostics('')).toBeNull();
    expect(parseDiagnostics(good.scenes[0]!.diagnostics)).toEqual({
      triangles: 14540,
      drawCalls: 26,
    });
    const result = checkPerfRecord({
      ...good,
      scenes: [{ quality: 'potato', dclMs: 100, heapMb: 10, diagnostics: '' }],
    });
    expect(result.ok).toBe(false);
    expect(result.violations.join('\n')).toMatch(/missing scene diagnostics/);
  });
});
