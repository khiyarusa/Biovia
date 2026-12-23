/**
 * Design System 2.0 tokens (Stage 41) — typed single source of truth.
 * Keep in sync with `src/design/tokens.css` (unit test enforces core parity).
 */
export const designTokens = {
  color: {
    light: {
      bg: '#f4fbf8',
      surface: '#ffffff',
      surface2: '#e8f7f1',
      text: '#10231f',
      muted: '#4b625c',
      border: '#b9d8cf',
      primary: '#1f6f5c',
      primaryText: '#ffffff',
      accent: '#0f766e',
      focus: '#0d6efd',
      danger: '#a4262c',
    },
    dark: {
      bg: '#0b1714',
      surface: '#12231e',
      surface2: '#173029',
      text: '#e8f4ef',
      muted: '#a9c3ba',
      border: '#35564d',
      primary: '#54c3a8',
      primaryText: '#06241c',
      accent: '#7dd3c0',
      focus: '#9ecbff',
      danger: '#ff8a8a',
    },
  },
  typography: {
    family: "'Inter Variable', 'Vazirmatn Variable', system-ui, sans-serif",
    scale: {
      xs: '0.75rem',
      sm: '0.875rem',
      md: '1rem',
      lg: '1.25rem',
      xl: '1.6rem',
      xxl: '2.25rem',
    },
    lineHeight: { tight: 1.2, normal: 1.55 },
  },
  spacing: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.5rem',
    6: '2rem',
    7: '3rem',
  },
  radius: { sm: '0.5rem', md: '0.75rem', lg: '1.25rem', xl: '1.75rem', pill: '999px' },
  elevation: {
    0: 'none',
    1: '0 1px 3px rgb(16 35 31 / 12%)',
    2: '0 8px 24px rgb(16 35 31 / 14%)',
    3: '0 18px 48px rgb(16 35 31 / 20%)',
  },
  motion: {
    fast: '120ms',
    normal: '220ms',
    slow: '420ms',
    ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  layout: {
    touchTarget: '44px',
    panelMaxInline: '40%',
    homeMaxInline: '64rem',
    canvasMinViewportShare: 0.75,
  },
} as const;

export type DesignTokens = typeof designTokens;

/** WCAG relative luminance + contrast helpers used by the contrast audit test. */
export function relativeLuminance(hex: string): number {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const linear = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0]! + 0.7152 * linear[1]! + 0.0722 * linear[2]!;
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}
