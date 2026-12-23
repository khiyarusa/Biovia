export interface Migration {
  from: number;
  to: number;
  up: (data: unknown) => unknown;
}

export interface MigrationResult {
  ok: boolean;
  version: number;
  data: unknown;
  migrated: boolean;
  reason?: string;
}

/**
 * Run a small chain of versioned local-storage migrations. Accepts either an
 * envelope `{version, data}` (or `{version, ...fields}`) or a legacy flat
 * value treated as version 0. Future versions and missing steps fail safely
 * so callers can fall back to defaults and keep a backup.
 */
export function runMigrations(
  raw: unknown,
  latestVersion: number,
  migrations: Migration[],
): MigrationResult {
  if (raw === null || typeof raw !== 'object') {
    return { ok: false, version: 0, data: null, migrated: false, reason: 'not-object' };
  }
  let version = 0;
  let data: unknown = raw;
  if (!Array.isArray(raw) && typeof (raw as { version?: unknown }).version === 'number') {
    const obj = raw as { version: number; data?: unknown };
    version = obj.version;
    if ('data' in obj) data = obj.data;
  }
  if (version > latestVersion) {
    return { ok: false, version, data: null, migrated: false, reason: 'future-version' };
  }
  const original = version;
  let guard = 0;
  while (version < latestVersion) {
    const step = migrations.find((m) => m.from === version && m.to > version);
    if (!step) {
      return { ok: false, version, data: null, migrated: false, reason: 'missing-migration' };
    }
    try {
      data = step.up(data);
    } catch {
      return { ok: false, version, data: null, migrated: false, reason: 'migration-threw' };
    }
    version = step.to;
    guard++;
    if (guard > 50) {
      return { ok: false, version, data: null, migrated: false, reason: 'migration-loop' };
    }
  }
  return { ok: true, version, data, migrated: original !== version };
}

export function wrapEnvelope(version: number, data: unknown): { version: number; data: unknown } {
  return { version, data };
}
