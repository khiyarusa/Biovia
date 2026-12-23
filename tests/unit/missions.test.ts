import { describe, expect, it } from 'vitest';
import { MISSIONS, MISSION_PATHS } from '@/content/missions';
import { validateMissionsData } from '@/content/missionsSchema';
import { createSafeStorage } from '@/lib/storage';
import {
  applyAppEvent,
  computeBadges,
  emptyProgress,
  loadProgress,
  migrateProgress,
  missionPercent,
  saveProgress,
} from '@/features/missions/progress';

describe('mission content and validator', () => {
  it('ships at least 30 hand-authored missions across three paths', () => {
    const parsed = validateMissionsData(
      { missions: MISSIONS, paths: MISSION_PATHS },
      { minMissions: 30 },
    );
    expect(parsed.missions.length).toBeGreaterThanOrEqual(30);
    expect(parsed.paths.map((p) => p.id)).toEqual(['curious', 'school', 'deep']);
    for (const p of parsed.paths) expect(p.missionIds.length).toBeGreaterThanOrEqual(8);
  });

  it('validator catches bad part/sim refs, missing checks and duplicate ids', () => {
    const base = MISSIONS[0]!;
    expect(() =>
      validateMissionsData(
        {
          missions: [{ ...base, objectives: [{ ...base.objectives[0]!, target: 'ghost-part' }] }],
          paths: [{ ...MISSION_PATHS[0]!, missionIds: [base.id] }],
        },
        { minMissions: 0 },
      ),
    ).toThrow(/unknown part/);
    expect(() =>
      validateMissionsData(
        {
          missions: [
            { ...base, objectives: [{ ...base.objectives[0]!, kind: 'run-sim', target: 'nope' }] },
          ],
          paths: [{ ...MISSION_PATHS[0]!, missionIds: [base.id] }],
        },
        { minMissions: 0 },
      ),
    ).toThrow(/unknown sim/);
    expect(() =>
      validateMissionsData(
        {
          missions: [
            {
              ...base,
              objectives: [{ id: 'a', kind: 'answer', target: 'answer-x', label: base.title }],
            },
          ],
          paths: [{ ...MISSION_PATHS[0]!, missionIds: [base.id] }],
        },
        { minMissions: 0 },
      ),
    ).toThrow(/no check/);
    expect(() =>
      validateMissionsData(
        { missions: [base, base], paths: [{ ...MISSION_PATHS[0]!, missionIds: [base.id] }] },
        { minMissions: 0 },
      ),
    ).toThrow(/Duplicate mission/);
  });
});

describe('mission progress and events', () => {
  it('checks objectives by app event, completes mission once and awards XP/badge', () => {
    const mission = MISSIONS.find((m) => m.id === 'curious-heart')!;
    let state = emptyProgress();
    state = applyAppEvent(state, { type: 'select-part', target: 'heart' });
    expect(missionPercent(state, mission)).toBe(50);
    expect(state.completed).not.toContain(mission.id);
    state = applyAppEvent(state, { type: 'run-sim', target: 'heart-ecg' });
    expect(state.completed).toContain(mission.id);
    expect(state.xp).toBe(mission.xp);
    expect(computeBadges(state)).toContain('first-mission');
    const again = applyAppEvent(state, { type: 'run-sim', target: 'heart-ecg' });
    expect(again.xp).toBe(state.xp);
  });

  it('wrong answers do not complete answer objectives; right answers do', () => {
    const mission = MISSIONS.find((m) => m.id === 'curious-brain')!;
    let state = applyAppEvent(emptyProgress(), { type: 'select-part', target: 'brain' });
    state = applyAppEvent(state, { type: 'answer', target: 'answer-brain', correct: false });
    expect(state.completed).not.toContain(mission.id);
    state = applyAppEvent(state, { type: 'answer', target: 'answer-brain', correct: true });
    expect(state.completed).toContain(mission.id);
  });

  it('awards path badge only when every mission in the path is complete', () => {
    let state = emptyProgress();
    for (const id of MISSION_PATHS[0]!.missionIds) {
      state = { ...state, completed: [...state.completed, id] };
    }
    expect(computeBadges(state)).toContain('path-curious');
    expect(computeBadges({ ...state, completed: state.completed.slice(0, 2) })).not.toContain(
      'path-curious',
    );
  });

  it('migrates valid progress and recovers corrupt or future storage', () => {
    const storage = createSafeStorage();
    const state = applyAppEvent(emptyProgress(), { type: 'select-part', target: 'heart' });
    expect(saveProgress(state, storage)).toBe(true);
    const loaded = loadProgress(storage);
    expect(loaded.recovered).toBe(false);
    expect(loaded.state.objectiveDone).toEqual(state.objectiveDone);

    expect(migrateProgress({ nonsense: true }).recovered).toBe(true);
    expect(migrateProgress({ ...state, version: 99 }).recovered).toBe(true);

    storage.set('biovia:missions', '{broken json');
    const bad = loadProgress(storage);
    expect(bad.recovered).toBe(true);
    expect(bad.state.completed).toEqual([]);
    expect(storage.get('biovia:missions:backup')).toBe('{broken json');
  });
});

describe('parent summary and mission adaptive density', () => {
  it('summarises progress per path, badges and in-progress missions', async () => {
    const { parentSummary } = await import('@/features/missions/progress');
    let state = emptyProgress();
    state = applyAppEvent(state, { type: 'select-part', target: 'heart' });
    state = applyAppEvent(state, { type: 'run-sim', target: 'heart-ecg' });
    state = applyAppEvent(state, { type: 'select-part', target: 'lungs' });
    const summary = parentSummary(state);
    expect(summary.completedCount).toBe(1);
    expect(summary.xp).toBe(10);
    expect(summary.badges).toContain('first-mission');
    expect(summary.paths.find((p) => p.id === 'curious')?.completed).toBe(1);
    expect(summary.inProgress.map((m) => m.id)).toContain('curious-lungs');
  });

  it('defines tier density for the missions screen and potato hides secondary blocks', async () => {
    const { missionLod } = await import('@/features/missions/lod');
    expect(missionLod('potato')).toEqual({
      compactCards: true,
      showPathSummary: false,
      showInProgressList: false,
    });
    expect(missionLod('low').showInProgressList).toBe(false);
    expect(missionLod('high').compactCards).toBe(false);
    expect(missionLod('high').showInProgressList).toBe(true);
  });
});
