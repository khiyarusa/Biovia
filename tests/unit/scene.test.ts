import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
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
import { shouldPauseFrame } from '@/scene/particles';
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

describe('ambient particles and instanced life', () => {
  it('caps ambient motes per tier and keeps them in one Points draw call', () => {
    for (const tier of ['potato', 'high', 'ultra'] as const) {
      const body = buildBodyScene(tier);
      const max = QUALITY_PRESETS[tier].maxParticles;
      expect(body.motes).toBeInstanceOf(THREE.Points);
      expect(body.motes.geometry.drawRange.count).toBeLessThanOrEqual(max);
      expect(body.bloodCells).toBeInstanceOf(THREE.InstancedMesh);
      body.dispose();
    }
  });
  it('reduces blood cell instances when the tier drops and keeps matrices static', () => {
    const body = buildBodyScene('high');
    const high = body.bloodCells.count;
    expect(body.bloodCells.instanceMatrix.usage).toBe(THREE.StaticDrawUsage);
    body.update(0.2, 'potato');
    expect(body.bloodCells.count).toBeLessThan(high);
    expect(body.bloodCells.count).toBeLessThanOrEqual(
      Math.round(QUALITY_PRESETS.potato.maxParticles * 1.2),
    );
    body.dispose();
  });
  it('shows a real density difference across tiers for blood cells and motes', () => {
    const low = buildBodyScene('potato');
    const high = buildBodyScene('ultra');
    expect(low.bloodCells.count).toBeLessThan(high.bloodCells.count);
    expect(low.motes.geometry.drawRange.count).toBeLessThan(high.motes.geometry.drawRange.count);
    low.dispose();
    high.dispose();
  });
  it('pauses frames when the tab is hidden or the canvas is off-screen', () => {
    expect(shouldPauseFrame(true, true)).toBe(true);
    expect(shouldPauseFrame(false, false)).toBe(true);
    expect(shouldPauseFrame(false, true)).toBe(false);
  });
  it('holds ambient motion time static in reduced-motion mode', () => {
    const body = buildBodyScene('medium');
    body.update(1.5, 'medium', false);
    const positions = body.motes.geometry.getAttribute('position');
    const before = positions.array.slice(0, 6);
    body.update(9.0, 'medium', true);
    // Calm mode keeps the shared shader clock at zero and never mutates CPU buffers.
    expect(Array.from(positions.array.slice(0, 6))).toEqual(Array.from(before));
    body.dispose();
  });
});
