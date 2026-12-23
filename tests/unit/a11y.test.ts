import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PERF_BUDGETS, budgetFor, frameTimeVerdict } from '@/features/quality/budgets';
import { evaluateGovernor, pickInitialTier } from '@/features/quality/quality';

function luminance(hex: string): number {
  const n = hex.replace('#', '');
  const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0]! + 0.7152 * lin[1]! + 0.0722 * lin[2]!;
}
function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

describe('design tokens and accessibility', () => {
  it('keeps main text/background pairs at WCAG AA contrast (4.5:1)', () => {
    const css = readFileSync('src/design/tokens.css', 'utf8');
    const value = (name: string) =>
      css.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1] ?? '';
    const lightText = value('--color-text');
    const lightBg = value('--color-bg');
    const lightMuted = value('--color-muted');
    const lightPrimary = value('--color-primary');
    const lightPrimaryText = value('--color-primary-text');
    expect(contrast(lightText, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(lightMuted, lightBg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(lightPrimaryText, lightPrimary)).toBeGreaterThanOrEqual(4.5);
  });

  it('defines visible focus styles and respects reduced motion', () => {
    const css = readFileSync('src/styles.css', 'utf8');
    const tokens = readFileSync('src/design/tokens.css', 'utf8');
    expect(css).toContain(':focus-visible');
    expect(tokens).toContain("[data-reduce-motion='true']");
    expect(css).toContain('outline: 3px solid var(--color-focus)');
  });
});

describe('performance budgets', () => {
  it('budgets exist per mode and tiers scale draw-call/triangle limits', () => {
    expect(PERF_BUDGETS.home.initialJsKb).toBeLessThanOrEqual(120);
    expect(budgetFor('potato').maxDrawCalls).toBeLessThan(budgetFor('ultra').maxDrawCalls);
    expect(budgetFor('potato').maxTriangles).toBeLessThan(budgetFor('ultra').maxTriangles);
    expect(budgetFor('medium').targetFps).toBe(60);
  });

  it('frame-time proxy and governor react to slow frames and weak 4-core iGPU', () => {
    expect(frameTimeVerdict('high', 40)).toBe('slow');
    expect(frameTimeVerdict('high', 10)).toBe('fast');
    expect(evaluateGovernor('high', 40, 0).tier).toBe('medium');
    expect(pickInitialTier({ deviceMemory: 8, hardwareConcurrency: 4 })).toBe('medium');
  });
});

describe('display option styles', () => {
  it('defines CSS hooks for high contrast, larger text and colorblind palettes', () => {
    const tokens = readFileSync('src/design/tokens.css', 'utf8');
    const css = readFileSync('src/styles.css', 'utf8');
    expect(tokens).toContain("[data-high-contrast='true']");
    expect(tokens).toContain("[data-large-text='true']");
    expect(tokens).toContain("[data-colorblind-safe='true']");
    expect(tokens).toContain('font-size: 112.5%');
    expect(css).toContain("[data-colorblind-safe='true'] .progress-fill");
  });
});
