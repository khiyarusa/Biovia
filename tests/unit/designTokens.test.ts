import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contrastRatio, designTokens } from '@/design/tokens';

describe('design system 2.0 tokens', () => {
  it('meets WCAG AA contrast for text/background and primary buttons in both themes', () => {
    for (const theme of ['light', 'dark'] as const) {
      const c = designTokens.color[theme];
      expect(contrastRatio(c.text, c.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(c.muted, c.bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(c.primaryText, c.primary)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(c.text, c.surface)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps typed tokens in sync with tokens.css', () => {
    const css = readFileSync('src/design/tokens.css', 'utf8');
    const light = designTokens.color.light;
    expect(css).toContain(`--color-bg: ${light.bg};`);
    expect(css).toContain(`--color-text: ${light.text};`);
    expect(css).toContain(`--color-primary: ${light.primary};`);
    const dark = designTokens.color.dark;
    expect(css).toContain(`--color-bg: ${dark.bg};`);
    expect(css).toContain(`--color-primary: ${dark.primary};`);
    for (const [key, value] of Object.entries(designTokens.spacing))
      expect(css).toContain(`--space-${key}: ${value};`);
    for (const [key, value] of Object.entries(designTokens.radius))
      expect(css).toContain(`--radius-${key}: ${value};`);
    expect(css).toContain(`--motion-ease: ${designTokens.motion.ease};`);
  });

  it('keeps raw hex colours out of component CSS/module code', () => {
    const styles = readFileSync('src/styles.css', 'utf8');
    expect(styles).not.toMatch(/#[0-9a-fA-F]{3,6}\b/);
    const components = readFileSync('src/design/components/index.tsx', 'utf8');
    expect(components).not.toMatch(/#[0-9a-fA-F]{3,6}\b/);
  });
});
