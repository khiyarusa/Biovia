import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const FILES = [
  'README.md',
  'README.fa.md',
  'docs/user-guide-en.md',
  'docs/user-guide-fa.md',
  'docs/faq-en.md',
  'docs/faq-fa.md',
  'docs/troubleshooting-en.md',
  'docs/troubleshooting-fa.md',
  'docs/release-notes-2.0.0.md',
  'docs/honesty-audit-v2.md',
  'docs/a11y-v2.md',
  'PROGRESS.md',
];

describe('docs link integrity (stage 67)', () => {
  it('all local markdown links in release/help docs resolve', () => {
    const missing: string[] = [];
    for (const file of FILES) {
      const text = readFileSync(file, 'utf8');
      for (const m of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
        const raw = m[1]!;
        if (/^(https?:|mailto:|#)/.test(raw)) continue;
        const path = raw.split('#')[0];
        if (path && !path.includes('NN') && !existsSync(path)) missing.push(`${file} -> ${raw}`);
      }
      for (const m of text.matchAll(/`(docs\/[A-Za-z0-9._/-]+\.md)`/g)) {
        const path = m[1]!;
        if (!path.includes('NN') && !existsSync(path)) missing.push(`${file} -> ${path}`);
      }
    }
    expect(missing).toEqual([]);
  });

  it('v2 release notes, guides and creator corner exist in both languages', () => {
    const notes = readFileSync('docs/release-notes-2.0.0.md', 'utf8');
    expect(notes).toContain('Verified in this release');
    expect(notes).toContain('Known limits');
    expect(notes).toContain('@mozrd');
    expect(notes).toContain('@angosht0');
    expect(notes).toContain('فارسی');
    for (const file of ['docs/user-guide-fa.md', 'docs/faq-fa.md', 'docs/troubleshooting-fa.md'])
      expect(readFileSync(file, 'utf8')).toContain('v2');
  });
});
