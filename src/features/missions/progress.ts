import { z } from 'zod';
import { createSafeStorage, type SafeStorage } from '@/lib/storage';
import { runMigrations } from '@/lib/migrations';
import type { AppEvent } from '@/lib/events';
import { MISSIONS, MISSION_PATHS, type Mission } from '@/content/missions';

export const MISSIONS_KEY = 'biovia:missions';
export const MISSIONS_VERSION = 1;

const progressSchema = z.object({
  version: z.number().int(),
  xp: z.number().int().nonnegative(),
  completed: z.array(z.string()),
  objectiveDone: z.record(z.string(), z.array(z.string())),
  lastMissionId: z.string().nullable(),
});

export interface MissionProgress {
  version: number;
  xp: number;
  completed: string[];
  objectiveDone: Record<string, string[]>;
  lastMissionId: string | null;
}

export function emptyProgress(): MissionProgress {
  return {
    version: MISSIONS_VERSION,
    xp: 0,
    completed: [],
    objectiveDone: {},
    lastMissionId: null,
  };
}

export function migrateProgress(raw: unknown): { state: MissionProgress; recovered: boolean } {
  const migrated = runMigrations(raw, MISSIONS_VERSION, [
    { from: 0, to: 1, up: (data) => ({ version: 1, ...(data as Record<string, unknown>) }) },
  ]);
  if (!migrated.ok) return { state: emptyProgress(), recovered: true };
  const parsed = progressSchema.safeParse(migrated.data);
  if (!parsed.success) return { state: emptyProgress(), recovered: true };
  const known = new Set(MISSIONS.map((m) => m.id));
  const state: MissionProgress = {
    version: MISSIONS_VERSION,
    xp: parsed.data.xp,
    completed: parsed.data.completed.filter((id) => known.has(id)),
    objectiveDone: Object.fromEntries(
      Object.entries(parsed.data.objectiveDone).filter(([id]) => known.has(id)),
    ),
    lastMissionId:
      parsed.data.lastMissionId && known.has(parsed.data.lastMissionId)
        ? parsed.data.lastMissionId
        : null,
  };
  return { state, recovered: false };
}

export function loadProgress(storage: SafeStorage = createSafeStorage()): {
  state: MissionProgress;
  recovered: boolean;
} {
  const raw = storage.get(MISSIONS_KEY);
  if (!raw) return { state: emptyProgress(), recovered: false };
  try {
    const result = migrateProgress(JSON.parse(raw));
    if (result.recovered) {
      storage.set(`${MISSIONS_KEY}:backup`, raw);
      storage.set(MISSIONS_KEY, JSON.stringify(result.state));
    }
    return result;
  } catch {
    storage.set(`${MISSIONS_KEY}:backup`, raw);
    const state = emptyProgress();
    storage.set(MISSIONS_KEY, JSON.stringify(state));
    return { state, recovered: true };
  }
}

export function saveProgress(state: MissionProgress, storage: SafeStorage = createSafeStorage()) {
  return storage.set(MISSIONS_KEY, JSON.stringify(state));
}

export function isObjectiveDone(
  state: MissionProgress,
  missionId: string,
  objectiveId: string,
): boolean {
  return (state.objectiveDone[missionId] ?? []).includes(objectiveId);
}

/** Apply an app event to endless missions; completes a mission when all objectives are done. */
export function applyAppEvent(
  state: MissionProgress,
  event: AppEvent,
  missions: Mission[] = MISSIONS,
): MissionProgress {
  let changed = false;
  const done: Record<string, string[]> = { ...state.objectiveDone };
  const completed = new Set(state.completed);
  let xp = state.xp;
  let lastMissionId = state.lastMissionId;
  for (const mission of missions) {
    for (const objective of mission.objectives) {
      if (objective.kind !== event.type) continue;
      if (objective.target !== event.target) continue;
      if (objective.kind === 'answer' && event.type === 'answer' && !event.correct) continue;
      const list = new Set(done[mission.id] ?? []);
      if (list.has(objective.id)) continue;
      list.add(objective.id);
      done[mission.id] = [...list];
      changed = true;
      lastMissionId = mission.id;
      if (
        mission.objectives.every((o) => done[mission.id]!.includes(o.id)) &&
        !completed.has(mission.id)
      ) {
        completed.add(mission.id);
        xp += mission.xp;
      }
    }
  }
  if (!changed) return state;
  return {
    version: MISSIONS_VERSION,
    xp,
    completed: [...completed],
    objectiveDone: done,
    lastMissionId,
  };
}

export function setLastMission(state: MissionProgress, missionId: string | null): MissionProgress {
  if (state.lastMissionId === missionId) return state;
  return { ...state, lastMissionId: missionId };
}

export function missionPercent(state: MissionProgress, mission: Mission): number {
  const done = new Set(state.objectiveDone[mission.id] ?? []);
  return Math.round(
    (mission.objectives.filter((o) => done.has(o.id)).length / mission.objectives.length) * 100,
  );
}

export function computeBadges(state: MissionProgress): string[] {
  const badges: string[] = [];
  if (state.completed.length >= 1) badges.push('first-mission');
  if (state.completed.length >= 15) badges.push('half-way');
  for (const path of MISSION_PATHS) {
    const allDone =
      path.missionIds.length > 0 && path.missionIds.every((id) => state.completed.includes(id));
    if (allDone) badges.push(`path-${path.id}`);
  }
  return badges;
}

export function pathCompleted(state: MissionProgress, pathId: string): number {
  const path = MISSION_PATHS.find((p) => p.id === pathId);
  if (!path) return 0;
  return path.missionIds.filter((id) => state.completed.includes(id)).length;
}

// Reactive store for React (same pattern as settings store).
let current: MissionProgress = loadProgress().state;
const listeners = new Set<() => void>();
const storage = createSafeStorage();
function publish(next: MissionProgress) {
  current = next;
  saveProgress(current, storage);
  listeners.forEach((l) => l());
}
export function getProgress(): MissionProgress {
  return current;
}
export function dispatchProgressEvent(event: AppEvent): void {
  const next = applyAppEvent(current, event);
  if (next !== current) publish(next);
}
export function selectMission(missionId: string | null): void {
  const next = setLastMission(current, missionId);
  if (next !== current) publish(next);
}
export function resetProgress(): void {
  publish(emptyProgress());
}
export function subscribeProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function reloadProgressFromStorage(storageImpl: SafeStorage = createSafeStorage()): void {
  current = loadProgress(storageImpl).state;
  listeners.forEach((l) => l());
}

export interface ParentSummary {
  xp: number;
  completedCount: number;
  totalMissions: number;
  percent: number;
  badges: string[];
  paths: { id: string; completed: number; total: number }[];
  inProgress: { id: string; percent: number }[];
}

/** Read-only summary for the parent/teacher view; contains no personal data. */
export function parentSummary(state: MissionProgress): ParentSummary {
  const totalMissions = MISSIONS.length;
  const completedCount = state.completed.length;
  return {
    xp: state.xp,
    completedCount,
    totalMissions,
    percent: totalMissions === 0 ? 0 : Math.round((completedCount / totalMissions) * 100),
    badges: computeBadges(state),
    paths: MISSION_PATHS.map((p) => ({
      id: p.id,
      completed: pathCompleted(state, p.id),
      total: p.missionIds.length,
    })),
    inProgress: MISSIONS.filter(
      (m) => !state.completed.includes(m.id) && missionPercent(state, m) > 0,
    ).map((m) => ({ id: m.id, percent: missionPercent(state, m) })),
  };
}
