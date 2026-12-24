import * as THREE from 'three';
import {
  ATLAS_ITEMS,
  BODY_SYSTEMS,
  type AtlasItem,
  type AtlasLayer,
  type BodySystem,
} from '@/content/atlas';
import {
  createPBRMaterial,
  disposePbrCache,
  fresnelShellMaterial,
  skinSubsurfaceMaterial,
} from '@/scene/materials';
import { createAmbientMotes, createBloodCells } from '@/scene/particles';
import { createOrganFx } from '@/scene/organFx';
import type { QualityTier } from '@/features/quality/quality';

export interface BodyViewState {
  system: BodySystem | 'all';
  layer: AtlasLayer | 'all';
  explode: number;
  isolateId: string | null;
  fadeOthers: boolean;
  xray: boolean;
}

export function defaultViewState(): BodyViewState {
  return {
    system: 'all',
    layer: 'all',
    explode: 0,
    isolateId: null,
    fadeOthers: false,
    xray: false,
  };
}

export interface PartEntry {
  item: AtlasItem;
  mesh: THREE.Mesh;
  lod: THREE.LOD | null;
  material: THREE.MeshPhysicalMaterial;
  basePosition: THREE.Vector3;
  baseScale: THREE.Vector3;
  baseOpacity: number;
  targetOpacity: number;
}

export interface BodySceneResult {
  group: THREE.Group;
  parts: Map<string, PartEntry>;
  pickables: THREE.Mesh[];
  bloodCells: THREE.InstancedMesh;
  motes: THREE.Points;
  setViewState: (state: BodyViewState) => void;
  focusTarget: (id: string) => THREE.Vector3 | null;
  update: (elapsed: number, tier: QualityTier, calm?: boolean) => void;
  dispose: () => void;
}

function geometryFor(kind: NonNullable<AtlasItem['scene']>['geometry']): THREE.BufferGeometry {
  if (kind === 'capsule') return new THREE.CapsuleGeometry(0.11, 0.38, 6, 12);
  if (kind === 'box') return new THREE.BoxGeometry(1, 1, 1);
  if (kind === 'cylinder') return new THREE.CylinderGeometry(0.12, 0.14, 0.42, 14);
  return new THREE.SphereGeometry(1, 22, 18);
}

export function buildBodyScene(tier: QualityTier): BodySceneResult {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const parts = new Map<string, PartEntry>();
  const pickables: THREE.Mesh[] = [];
  const qualityLevel = ['potato', 'low', 'medium', 'high', 'ultra'].indexOf(tier);

  // Skin silhouette
  const bodyGeo = new THREE.CapsuleGeometry(0.42, 0.95, 8, 20);
  const torsoMat = createPBRMaterial('skin', tier, 0x8fd3c1);
  const torso = new THREE.Mesh(bodyGeo, torsoMat);
  torso.position.set(0, 1.1, 0);
  torso.scale.set(1, 1, 0.72);
  torso.userData.entityId = 'skin';
  torso.castShadow = true;
  torso.receiveShadow = true;
  group.add(torso);
  pickables.push(torso);
  disposables.push(bodyGeo, torsoMat);

  const headGeo = new THREE.SphereGeometry(0.25, 24, 20);
  const headMat = createPBRMaterial('skin', tier, 0xcfe8de);
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.set(0, 1.78, 0);
  head.castShadow = true;
  group.add(head);
  disposables.push(headGeo, headMat);

  const armMat = createPBRMaterial('skin', tier, 0x8fd3c1);
  armMat.transparent = true;
  headMat.transparent = true;
  torsoMat.transparent = true;
  disposables.push(armMat);
  const limbMeshes: THREE.Mesh[] = [];
  const armMeshes: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const armGeo = new THREE.CapsuleGeometry(0.095, 0.62, 6, 12);
    const arm = new THREE.Mesh(armGeo, armMat);
    arm.position.set(side * 0.54, 1.15, 0);
    arm.rotation.z = side * -0.18;
    arm.userData.baseRotZ = arm.rotation.z;
    group.add(arm);
    limbMeshes.push(arm);
    armMeshes.push(arm);
    disposables.push(armGeo);
    const legGeo = new THREE.CapsuleGeometry(0.13, 0.62, 6, 12);
    const leg = new THREE.Mesh(legGeo, armMat);
    leg.position.set(side * 0.2, 0.36, 0);
    group.add(leg);
    limbMeshes.push(leg);
    disposables.push(legGeo);
  }

  // Approximate skin SSS rim shells only on high/ultra (skipped on weak tiers).
  const skinShellMat = qualityLevel >= 3 ? skinSubsurfaceMaterial(1) : null;
  const skinShells: THREE.Mesh[] = [];
  if (skinShellMat) {
    disposables.push(skinShellMat);
    const torsoShell = new THREE.Mesh(bodyGeo, skinShellMat);
    torsoShell.position.copy(torso.position);
    torsoShell.scale.copy(torso.scale).multiplyScalar(1.035);
    torsoShell.renderOrder = 2;
    group.add(torsoShell);
    skinShells.push(torsoShell);
    const headShell = new THREE.Mesh(headGeo, skinShellMat);
    headShell.position.copy(head.position);
    headShell.scale.setScalar(1.05);
    headShell.renderOrder = 2;
    group.add(headShell);
    skinShells.push(headShell);
  }

  let heartShell: THREE.Mesh | null = null;
  for (const item of ATLAS_ITEMS) {
    if (!item.scene) continue;
    const spec = item.scene;
    const geo = geometryFor(spec.geometry);
    const mat = createPBRMaterial(
      'organ',
      tier,
      spec.color,
      item.id === 'brain' ? 0x7a4cff : 0x000000,
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...spec.position);
    mesh.scale.set(...spec.scale);
    mesh.rotation.z = spec.rotationZ ?? 0;
    mesh.userData.entityId = item.id;
    mesh.name = item.id;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = true;
    let lod: THREE.LOD | null = null;
    if (item.layer === 'organs' && qualityLevel >= 2) {
      mesh.frustumCulled = true;
      const lodObj = new THREE.LOD();
      lodObj.addLevel(mesh, 0);
      const lowGeo = new THREE.SphereGeometry(1, 8, 6);
      const low = new THREE.Mesh(lowGeo, mat);
      low.position.copy(mesh.position);
      low.scale.copy(mesh.scale);
      low.userData.entityId = item.id;
      lodObj.addLevel(low, 3.5);
      group.add(lodObj);
      lod = lodObj;
      disposables.push(lowGeo);
    } else {
      group.add(mesh);
    }
    const basePosition = new THREE.Vector3(...spec.position);
    parts.set(item.id, {
      item,
      mesh,
      lod,
      material: mat,
      basePosition,
      baseScale: new THREE.Vector3(...spec.scale),
      baseOpacity: item.layer === 'skin' ? 0.86 : 1,
      targetOpacity: item.layer === 'skin' ? 0.86 : 1,
    });
    pickables.push(mesh);
    disposables.push(geo, mat);

    if (item.id === 'heart' && qualityLevel >= 2) {
      const shell = new THREE.Mesh(geo, fresnelShellMaterial(0xff8a8a));
      shell.position.copy(mesh.position);
      shell.scale.copy(mesh.scale).multiplyScalar(1.08);
      shell.rotation.z = mesh.rotation.z;
      shell.userData.entityId = 'heart';
      group.add(shell);
      heartShell = shell;
      disposables.push(shell.material);
    }
  }

  const blood = createBloodCells(tier);
  const bloodCells = blood.mesh;
  group.add(bloodCells);
  disposables.push(blood);

  // GPU-instanced ambient motes (single Points draw call, tier-capped).
  const motesBundle = createAmbientMotes(tier);
  const motes = motesBundle.points;
  group.add(motes);
  disposables.push(motesBundle);

  const centerOf = (id: string, fallback: [number, number, number]): [number, number, number] => {
    const e = parts.get(id);
    return e ? [e.basePosition.x, e.basePosition.y, e.basePosition.z] : fallback;
  };
  const organFx = createOrganFx(tier, {
    heart: centerOf('heart', [0.14, 1.24, 0.1]),
    lungs: centerOf('lungs', [-0.15, 1.3, -0.02]),
    brain: centerOf('brain', [0, 1.78, 0.02]),
    liver: centerOf('liver', [-0.12, 1.05, 0.08]),
    kidneys: centerOf('kidneys', [0, 0.9, -0.08]),
  });
  group.add(organFx.points);
  disposables.push(organFx);

  let lastTier = tier;
  let motionTime = 0;
  const center = new THREE.Vector3(0, 1.1, 0);
  let currentState = defaultViewState();

  let skinTargetOpacity = 0.86;
  let skinVisible = true;

  const setViewState = (state: BodyViewState) => {
    currentState = state;
    for (const [id, entry] of parts) {
      const { item, mesh, lod, material } = entry;
      const matchesSystem =
        state.system === 'all' || item.layer === 'skin' || item.systems.includes(state.system);
      const matchesLayer = state.layer === 'all' || item.layer === state.layer;
      const isolated = state.isolateId === null || state.isolateId === id;
      const visible =
        matchesSystem && matchesLayer && (state.isolateId === null || isolated || state.fadeOthers);
      if (lod) lod.visible = visible;
      else mesh.visible = visible;
      material.wireframe = state.xray;
      material.transparent = true;
      let target = entry.baseOpacity;
      if (!matchesLayer) target = 0;
      else if (state.isolateId !== null && !isolated) target = state.fadeOthers ? 0.08 : 0;
      else if (state.xray) target = 0.28;
      entry.targetOpacity = target;
      material.needsUpdate = true;
      const offset = entry.basePosition
        .clone()
        .sub(center)
        .multiplyScalar(1 + state.explode * 0.85);
      mesh.position.copy(center).add(offset);
      if (lod && lod.children[1]) {
        lod.children[1].position.copy(mesh.position);
      }
    }
    const skinLayerMatch = state.layer === 'all' || state.layer === 'skin';
    skinVisible = skinLayerMatch && (state.isolateId === null || state.isolateId === 'skin');
    skinTargetOpacity =
      !skinLayerMatch || (state.isolateId !== null && state.isolateId !== 'skin')
        ? 0
        : state.xray
          ? 0.2
          : 0.86;
    pickables.forEach((m) => {
      const id = String(m.userData.entityId ?? '');
      if (id === 'skin') m.visible = skinVisible || skinTargetOpacity > 0.01;
    });
    torsoMat.wireframe = state.xray;
    torsoMat.transparent = true;
    torsoMat.needsUpdate = true;
    headMat.wireframe = state.xray;
    headMat.transparent = true;
    armMat.wireframe = state.xray;
    armMat.transparent = true;
    skinShells.forEach((shell) => {
      shell.visible = skinLayerMatch && (state.isolateId === null || state.isolateId === 'skin');
    });
  };

  let lastElapsed = 0;
  const update = (elapsed: number, nextTier: QualityTier, calm = false) => {
    if (nextTier !== lastTier) {
      lastTier = nextTier;
      blood.setCount(nextTier);
      motesBundle.setCount(nextTier);
    }
    const delta = Math.max(0, Math.min(0.05, elapsed - lastElapsed));
    lastElapsed = elapsed;
    const blend = 1 - Math.exp(-delta * 9);
    // Reduced motion calms ambient drift: hold the shader clock at a static pose.
    if (!calm) motionTime = elapsed;
    const t = calm ? 0 : motionTime;
    blood.setTime(t);
    motesBundle.setTime(t);
    // Smooth layer/isolate opacity transitions.
    for (const entry of parts.values()) {
      entry.material.opacity += (entry.targetOpacity - entry.material.opacity) * blend;
    }
    for (const mat of [torsoMat, headMat, armMat]) {
      mat.opacity += (skinTargetOpacity - mat.opacity) * blend;
    }
    // Living idle: breathing chest, subtle posture sway and heartbeat pulse.
    const breath = Math.sin(t * 1.15) * 0.012;
    torso.scale.set(1 + breath * 0.45, 1 + breath, 0.72 + breath * 0.45);
    head.position.y = 1.78 + breath * 0.35;
    armMeshes.forEach((arm, i) => {
      arm.rotation.z = Number(arm.userData.baseRotZ ?? 0) + Math.sin(t * 0.8 + i * 1.7) * 0.008;
    });
    group.rotation.y = Math.sin(t * 0.16) * 0.012;
    if (skinShells[0]) {
      skinShells[0].scale
        .set(1 + breath * 0.45, 1 + breath, 0.72 + breath * 0.45)
        .multiplyScalar(1.035);
      skinShells[0].position.y = 1.1 + breath * 0.06;
    }
    if (skinShells[1]) skinShells[1].position.y = head.position.y;
    organFx.setTime(t);
    // Organ idle animations: heartbeat deformation, lung breathing, brain pulse.
    const beatPhase = 0.5 + 0.5 * Math.sin(t * 7.4);
    const beat = 1 + beatPhase * 0.07;
    const heart = parts.get('heart');
    if (heart) {
      heart.mesh.scale
        .copy(heart.baseScale)
        .multiply(new THREE.Vector3(beat, 1 + beatPhase * 0.045, beat));
      if (heartShell) {
        heartShell.scale
          .copy(heart.baseScale)
          .multiplyScalar(1.08)
          .multiply(new THREE.Vector3(beat, 1 + beatPhase * 0.045, beat));
      }
      if (currentState.isolateId === null && currentState.explode === 0) {
        heart.mesh.rotation.x = Math.sin(t * 2.2) * 0.03;
      }
    }
    const breathWave = Math.sin(t * 1.15);
    const lungs = parts.get('lungs');
    if (lungs) {
      lungs.mesh.scale.set(
        lungs.baseScale.x * (1 + breathWave * 0.055),
        lungs.baseScale.y * (1 + breathWave * 0.035),
        lungs.baseScale.z * (1 + breathWave * 0.07),
      );
      if (lungs.lod?.children[1]) {
        lungs.lod.children[1].scale.copy(lungs.mesh.scale);
      }
    }
    const brain = parts.get('brain');
    if (brain) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
      brain.material.emissive.setHex(0x7a4cff);
      brain.material.emissiveIntensity = qualityLevel >= 2 ? 0.18 + pulse * 0.42 : 0;
      const brainBreath = 1 + breathWave * 0.012;
      brain.mesh.scale.copy(brain.baseScale).multiplyScalar(brainBreath);
    }
    const shimmer = 0.12 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.6));
    for (const id of ['liver', 'kidneys']) {
      const organ = parts.get(id);
      if (!organ) continue;
      organ.material.emissive.setHex(id === 'liver' ? 0x5a2a12 : 0x4a1f3f);
      organ.material.emissiveIntensity = qualityLevel >= 2 ? shimmer : 0;
    }
  };

  const focusTarget = (id: string): THREE.Vector3 | null => {
    const entry =
      parts.get(id) ??
      (id === 'skin' ? { mesh: torso, basePosition: torso.position.clone() } : undefined);
    if (!entry) return null;
    return entry.mesh.getWorldPosition(new THREE.Vector3());
  };

  return {
    group,
    parts,
    pickables,
    bloodCells,
    motes,
    setViewState,
    focusTarget,
    update,
    dispose: () => {
      for (const d of disposables) d.dispose();
      disposePbrCache();
      group.clear();
    },
  };
}

export function isSystem(id: string): id is BodySystem {
  return (BODY_SYSTEMS as string[]).includes(id);
}
