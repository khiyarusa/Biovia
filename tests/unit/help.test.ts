import { describe, expect, it } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { HELP_FAQ, HELP_GUIDE, HELP_TROUBLESHOOTING, RELEASE_NOTES_2_0 } from '@/content/help';

describe('help content and release metadata', () => {
  it('has bilingual guide, FAQ, troubleshooting and 2.0.0 release notes', () => {
    expect(HELP_GUIDE.length).toBeGreaterThanOrEqual(4);
    expect(HELP_FAQ.length).toBeGreaterThanOrEqual(3);
    expect(HELP_TROUBLESHOOTING.length).toBeGreaterThanOrEqual(3);
    for (const entry of [...HELP_GUIDE, ...HELP_FAQ, ...HELP_TROUBLESHOOTING]) {
      expect(entry.title.en.trim()).not.toBe('');
      expect(entry.title.fa.trim()).not.toBe('');
      expect(entry.body.en.trim()).not.toBe('');
      expect(entry.body.fa.trim()).not.toBe('');
    }
    expect(RELEASE_NOTES_2_0.version).toBe('2.0.0');
    expect(RELEASE_NOTES_2_0.limits.en).toContain('unsigned');
    expect(RELEASE_NOTES_2_0.limits.fa).toContain('امضا');
  });

  it('keeps version 2.0.0 single-source across package, Tauri and Cargo', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    const conf = JSON.parse(readFileSync('apps/desktop/src-tauri/tauri.conf.json', 'utf8'));
    const cargo = readFileSync('apps/desktop/src-tauri/Cargo.toml', 'utf8');
    expect(pkg.version).toBe('2.0.0');
    expect(conf.version).toBe('2.0.0');
    expect(cargo).toContain('version = "2.0.0"');
    for (const target of ['nsis', 'msi', 'dmg', 'appimage', 'deb'])
      expect(conf.bundle.targets).toContain(target);
    for (const icon of conf.bundle.icon)
      expect(existsSync(`apps/desktop/src-tauri/${icon}`)).toBe(true);
    for (const doc of [
      'CHANGELOG.md',
      'docs/release-notes-1.0.0.md',
      'docs/release-notes-2.0.0.md',
      'docs/user-guide-en.md',
      'docs/user-guide-fa.md',
      'docs/faq-en.md',
      'docs/faq-fa.md',
      'docs/troubleshooting-en.md',
      'docs/troubleshooting-fa.md',
    ])
      expect(existsSync(doc), doc).toBe(true);
  });
});
