import { describe, expect, it } from 'vitest';
import {
  CAMERA_LIMITS,
  cameraPosition,
  createCameraRig,
  focusCamera,
  orbitCamera,
  panCamera,
  zoomCamera,
} from '@/scene/cameraRig';
import { loadSceneAsset } from '@/scene/assetPipeline';
import { detectCapabilities } from '@/scene/capabilities';
import { buildBodyScene } from '@/scene/bodyModel';
import { QUALITY_PRESETS } from '@/features/quality/quality';

describe('camera rig', () => {
  it('clamps zoom radius inside limits', () => {
    let rig = createCameraRig();
    for (let i = 0; i < 20; i++) rig = zoomCamera(rig, 0.5);
    expect(rig.radius).toBe(CAMERA_LIMITS.minRadius);
    for (let i = 0; i < 20; i++) rig = zoomCamera(rig, 2);
    expect(rig.radius).toBe(CAMERA_LIMITS.maxRadius);
  });
  it('clamps orbit pitch', () => {
    const rig = orbitCamera(createCameraRig(), 0, 100);
    expect(rig.phi).toBeCloseTo(CAMERA_LIMITS.maxPhi);
  });
  it('focuses on a target with a bounded radius', () => {
    const rig = focusCamera(createCameraRig(), [0.2, 1.4, 0.1], 0.1);
    expect(rig.target).toEqual([0.2, 1.4, 0.1]);
    expect(rig.radius).toBe(CAMERA_LIMITS.minRadius);
  });
  it('pan stays bounded', () => {
    const rig = panCamera(createCameraRig(), 50, -50);
    expect(rig.target[0]).toBe(2.2);
    expect(rig.target[1]).toBe(0);
  });
  it('produces a camera position at the right radius from target', () => {
    const rig = createCameraRig();
    const [x, y, z] = cameraPosition(rig);
    const dist = Math.hypot(x - rig.target[0], y - rig.target[1], z - rig.target[2]);
    expect(dist).toBeCloseTo(rig.radius, 5);
  });
});

describe('asset pipeline', () => {
  it('falls back to procedural geometry when no asset URL exists', async () => {
    const progress: number[] = [];
    const res = await loadSceneAsset({ fallback: () => 'procedural-body' }, (p) =>
      progress.push(p.percent),
    );
    expect(res).toEqual({ kind: 'procedural', value: 'procedural-body' });
    expect(progress.at(-1)).toBe(100);
  });
  it('rejects unsupported URLs and uses fallback', async () => {
    const res = await loadSceneAsset({ url: '/bad.txt', fallback: () => 42 }, () => {});
    expect(res.kind).toBe('procedural');
  });
});

describe('capabilities detection', () => {
  it('reports no WebGL2 when the context factory returns null', () => {
    const fakeCanvas = { getContext: () => null } as unknown as HTMLCanvasElement;
    const caps = detectCapabilities(() => fakeCanvas);
    expect(caps.webgl2).toBe(false);
  });
  it('reports WebGL2 when a context exists', () => {
    const lose = { loseContext: () => {} };
    const fakeCanvas = {
      getContext: () => ({ getExtension: () => lose }),
    } as unknown as HTMLCanvasElement;
    expect(detectCapabilities(() => fakeCanvas).webgl2).toBe(true);
  });
});

describe('scene core disposal and instancing', () => {
  it('disposes geometries/materials and clears the scene group', () => {
    const body = buildBodyScene('potato');
    expect(body.group.children.length).toBeGreaterThan(0);
    expect(body.bloodCells.isInstancedMesh).toBe(true);
    expect(body.bloodCells.count).toBeLessThanOrEqual(QUALITY_PRESETS.potato.maxInstances);
    body.dispose();
    expect(body.group.children.length).toBe(0);
  });

  it('repeated build/dispose journeys do not throw or leak group children', () => {
    for (let i = 0; i < 3; i++) {
      const body = buildBodyScene('low');
      body.update(0.5, 'low');
      body.dispose();
      expect(body.group.children).toHaveLength(0);
    }
  });

  it('potato draws no more instances than ultra and keeps DPR capped', () => {
    expect(QUALITY_PRESETS.potato.maxParticles).toBeLessThan(QUALITY_PRESETS.ultra.maxParticles);
    expect(QUALITY_PRESETS.potato.pixelRatioCap).toBeLessThanOrEqual(1);
    expect(QUALITY_PRESETS.ultra.shadowMapSize).toBeGreaterThanOrEqual(
      QUALITY_PRESETS.potato.shadowMapSize,
    );
  });
});
