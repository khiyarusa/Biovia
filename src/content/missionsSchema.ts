import { z } from 'zod';
import { KNOWN_PART_TARGETS, KNOWN_SIM_TARGETS, type Mission, type MissionPath } from './missions';

const localized = z.object({ en: z.string().min(1), fa: z.string().min(1) });
const checkSchema = z.object({
  question: localized,
  options: z.array(localized).min(2),
  correctIndex: z.number().int().nonnegative(),
});
const objectiveSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  kind: z.enum(['select-part', 'run-sim', 'answer']),
  target: z.string().min(1),
  label: localized,
  check: checkSchema.optional(),
});
const missionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  path: z.enum(['curious', 'school', 'deep']),
  topic: z.string().min(1),
  title: localized,
  goal: localized,
  xp: z.number().int().positive().max(1000),
  hints: z.array(localized).min(2),
  objectives: z.array(objectiveSchema).min(1),
});
const pathSchema = z.object({
  id: z.enum(['curious', 'school', 'deep']),
  title: localized,
  audience: localized,
  summary: localized,
  missionIds: z.array(z.string()),
});

export function validateMissionsData(
  raw: { missions: unknown; paths: unknown },
  opts: { minMissions?: number } = {},
) {
  const missions = z.array(missionSchema).parse(raw.missions);
  const paths = z.array(pathSchema).parse(raw.paths);
  const ids = new Set<string>();
  for (const m of missions) {
    if (ids.has(m.id)) throw new Error(`Duplicate mission id: ${m.id}`);
    ids.add(m.id);
    if (!paths.some((p) => p.id === m.path))
      throw new Error(`Mission ${m.id} points to unknown path ${m.path}`);
    const objIds = new Set<string>();
    for (const o of m.objectives) {
      if (objIds.has(o.id)) throw new Error(`Duplicate objective id ${o.id} in ${m.id}`);
      objIds.add(o.id);
      if (o.kind === 'select-part' && !(KNOWN_PART_TARGETS as readonly string[]).includes(o.target))
        throw new Error(`Mission ${m.id} objective ${o.id} points to unknown part ${o.target}`);
      if (o.kind === 'run-sim' && !(KNOWN_SIM_TARGETS as readonly string[]).includes(o.target))
        throw new Error(`Mission ${m.id} objective ${o.id} points to unknown sim ${o.target}`);
      if (o.kind === 'answer') {
        if (!o.check) throw new Error(`Mission ${m.id} answer objective ${o.id} has no check`);
        if (o.check.correctIndex >= o.check.options.length)
          throw new Error(`Mission ${m.id} answer objective ${o.id} has bad correctIndex`);
      }
    }
  }
  const pathIds = new Set<string>();
  for (const p of paths) {
    if (pathIds.has(p.id)) throw new Error(`Duplicate path id: ${p.id}`);
    pathIds.add(p.id);
    for (const mid of p.missionIds) {
      if (!ids.has(mid)) throw new Error(`Path ${p.id} references unknown mission ${mid}`);
      const mission = missions.find((m) => m.id === mid);
      if (mission && mission.path !== p.id)
        throw new Error(`Path ${p.id} lists mission ${mid} from another path`);
    }
  }
  for (const m of missions) {
    const path = paths.find((p) => p.id === m.path);
    if (path && !path.missionIds.includes(m.id))
      throw new Error(`Mission ${m.id} missing from its path ${m.path}`);
  }
  const min = opts.minMissions ?? 0;
  if (missions.length < min)
    throw new Error(`Expected at least ${min} launch missions, found ${missions.length}`);
  return { missions: missions as Mission[], paths: paths as MissionPath[] };
}
