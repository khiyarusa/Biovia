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
import { buildBodyScene, defaultViewState } from '@/scene/bodyModel';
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

describe('body scale skin and living idle', () => {
  it('adds skin SSS rim shells only on high/ultra tiers', () => {
    const high = buildBodyScene('high');
    const highShells = high.group.children.filter(
      (c) => (c as THREE.Mesh).renderOrder === 2,
    ).length;
    expect(highShells).toBe(2);
    high.dispose();
    const potato = buildBodyScene('potato');
    const potatoShells = potato.group.children.filter(
      (c) => (c as THREE.Mesh).renderOrder === 2,
    ).length;
    expect(potatoShells).toBe(0);
    potato.dispose();
  });

  it('fades non-matching layers smoothly to zero opacity', () => {
    const body = buildBodyScene('high');
    const heart = body.parts.get('heart')!;
    body.setViewState({ ...defaultViewState(), layer: 'skin' });
    expect(heart.targetOpacity).toBe(0);
    for (let i = 0; i < 40; i++) body.update(i * 0.05, 'high');
    expect(heart.material.opacity).toBeLessThan(0.2);
    body.setViewState({ ...defaultViewState(), layer: 'organs' });
    for (let i = 40; i < 120; i++) body.update(i * 0.05, 'high');
    expect(heart.material.opacity).toBeGreaterThan(0.8);
    body.dispose();
  });

  it('breathes when motion is allowed and holds still when reduced motion calms it', () => {
    const body = buildBodyScene('high');
    const torso = body.group.children.find((c) => c.userData.entityId === 'skin') as THREE.Mesh;
    body.update(0.4, 'high', false);
    const breathing = torso.scale.y;
    expect(Math.abs(breathing - 1)).toBeGreaterThan(0.001);
    body.update(9.2, 'high', true);
    const paused = torso.scale.y;
    body.update(12.7, 'high', true);
    expect(torso.scale.y).toBe(paused);
    expect(paused).toBeCloseTo(1, 3);
    body.dispose();
  });
});

describe('organ scale animation and expert depth', () => {
  it('animates heartbeat and lung breathing, and freezes both under reduced motion', () => {
    const body = buildBodyScene('high');
    const heart = body.parts.get('heart')!;
    const lungs = body.parts.get('lungs')!;
    body.update(0.21, 'high', false);
    const heartA = heart.mesh.scale.x;
    const lungsA = lungs.mesh.scale.x;
    body.update(0.42, 'high', false);
    expect(heart.mesh.scale.x).not.toBeCloseTo(heartA, 4);
    expect(lungs.mesh.scale.x).not.toBeCloseTo(lungsA, 4);
    const frozenHeart = heart.mesh.scale.x;
    body.update(1.0, 'high', true);
    const pausedHeart = heart.mesh.scale.x;
    body.update(2.0, 'high', true);
    expect(heart.mesh.scale.x).toBe(pausedHeart);
    expect(pausedHeart).not.toBe(frozenHeart);
    body.dispose();
  });

  it('creates a tier-capped organ FX layer and brain glow stays off on weak tiers', () => {
    const high = buildBodyScene('high');
    const fx = high.group.children.filter(
      (c) => c instanceof THREE.Points && c.renderOrder === 1,
    ) as THREE.Points[];
    expect(fx).toHaveLength(1);
    expect(fx[0]!.geometry.drawRange.count).toBeLessThanOrEqual(QUALITY_PRESETS.high.maxParticles);
    high.dispose();
    const potato = buildBodyScene('potato');
    potato.update(0.5, 'potato', false);
    expect(potato.parts.get('brain')!.material.emissiveIntensity).toBe(0);
    potato.dispose();
  });

  it('ships sourced expert layers for heart, brain, lungs, liver and kidneys', () => {
    const body = buildBodyScene('potato');
    for (const id of ['heart', 'brain', 'lungs', 'liver', 'kidneys']) {
      const expert = body.parts.get(id)!.item.expert;
      expect(expert, id).toBeDefined();
      expect(expert!.en.length).toBeGreaterThan(20);
      expect(expert!.fa.length).toBeGreaterThan(10);
      expect(expert!.source.length).toBeGreaterThan(3);
      expect(['Verified fact', 'Simplification', 'Estimate']).toContain(expert!.label);
    }
    body.dispose();
  });
});
