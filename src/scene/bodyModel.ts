import * as THREE from 'three';
import { ATLAS_ITEMS, BODY_SYSTEMS, type AtlasItem, type BodySystem } from '@/content/atlas';
import { createPBRMaterial, disposePbrCache, fresnelShellMaterial } from '@/scene/materials';
import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

export interface BodyViewState {
  system: BodySystem | 'all';
  explode: number;
  isolateId: string | null;
  fadeOthers: boolean;
  xray: boolean;
}

export function defaultViewState(): BodyViewState {
  return { system: 'all', explode: 0, isolateId: null, fadeOthers: false, xray: false };
}

export interface PartEntry {
  item: AtlasItem;
  mesh: THREE.Mesh;
  lod: THREE.LOD | null;
  material: THREE.MeshPhysicalMaterial;
  basePosition: THREE.Vector3;
  baseOpacity: number;
}

export interface BodySceneResult {
  group: THREE.Group;
  parts: Map<string, PartEntry>;
  pickables: THREE.Mesh[];
  bloodCells: THREE.InstancedMesh;
  setViewState: (state: BodyViewState) => void;
  focusTarget: (id: string) => THREE.Vector3 | null;
  update: (elapsed: number, tier: QualityTier) => void;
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
  const q = QUALITY_PRESETS[tier];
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
  disposables.push(armMat);
  for (const side of [-1, 1]) {
    const armGeo = new THREE.CapsuleGeometry(0.095, 0.62, 6, 12);
    const arm = new THREE.Mesh(armGeo, armMat);
    arm.position.set(side * 0.54, 1.15, 0);
    arm.rotation.z = side * -0.18;
    group.add(arm);
    disposables.push(armGeo);
    const legGeo = new THREE.CapsuleGeometry(0.13, 0.62, 6, 12);
    const leg = new THREE.Mesh(legGeo, armMat);
    leg.position.set(side * 0.2, 0.36, 0);
    group.add(leg);
    disposables.push(legGeo);
  }

  for (const item of ATLAS_ITEMS) {
    if (!item.scene) continue;
    const spec = item.scene;
    const geo = geometryFor(spec.geometry);
    const mat = createPBRMaterial('organ', tier, spec.color);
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
      baseOpacity: item.layer === 'skin' ? 0.86 : 1,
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
      disposables.push(shell.material);
    }
  }

  const maxCells = Math.min(260, q.maxInstances);
  const cellGeo = new THREE.SphereGeometry(0.022, 6, 5);
  const cellMat = createPBRMaterial('blood', tier, 0xd7263d);
  const bloodCells = new THREE.InstancedMesh(cellGeo, cellMat, maxCells);
  bloodCells.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bloodCells.frustumCulled = false;
  group.add(bloodCells);
  disposables.push(cellGeo, cellMat);

  const dummy = new THREE.Object3D();
  let lastTier = tier;
  const center = new THREE.Vector3(0, 1.1, 0);
  let currentState = defaultViewState();

  const setViewState = (state: BodyViewState) => {
    currentState = state;
    for (const [id, entry] of parts) {
      const { item, mesh, lod, material } = entry;
      const matchesSystem =
        state.system === 'all' || item.layer === 'skin' || item.systems.includes(state.system);
      const isolated = state.isolateId === null || state.isolateId === id;
      const visible = matchesSystem && (state.isolateId === null || isolated || state.fadeOthers);
      if (lod) lod.visible = visible;
      else mesh.visible = visible;
      material.wireframe = state.xray;
      material.transparent = true;
      if (state.isolateId !== null && !isolated) {
        material.opacity = state.fadeOthers ? 0.08 : 0;
      } else if (state.xray) {
        material.opacity = 0.28;
      } else {
        material.opacity = entry.baseOpacity;
      }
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
    pickables.forEach((m) => {
      const id = String(m.userData.entityId ?? '');
      if (id === 'skin') m.visible = state.isolateId === null || state.isolateId === 'skin';
    });
    torsoMat.wireframe = state.xray;
    torsoMat.opacity = state.xray ? 0.2 : 0.86;
    torsoMat.transparent = true;
    torsoMat.needsUpdate = true;
  };

  const update = (elapsed: number, nextTier: QualityTier) => {
    if (nextTier !== lastTier) {
      lastTier = nextTier;
      const count = Math.min(maxCells, QUALITY_PRESETS[nextTier].maxInstances);
      bloodCells.count = count;
    }
    const count = bloodCells.count;
    for (let i = 0; i < count; i++) {
      const t = elapsed * 0.22 + (i / Math.max(1, count)) * Math.PI * 2;
      const ring = 1 + 0.18 * Math.sin(i * 1.7);
      dummy.position.set(
        Math.cos(t) * 0.45 * ring,
        1.1 + Math.sin(t * 2.1 + i) * 0.36,
        Math.sin(t) * 0.26,
      );
      const s = 0.7 + 0.5 * Math.abs(Math.sin(i * 0.37));
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      bloodCells.setMatrixAt(i, dummy.matrix);
    }
    bloodCells.instanceMatrix.needsUpdate = true;
    if (currentState.isolateId === null && currentState.explode === 0) {
      // keep heart shell roughly in place while pulsing subtly
      const heart = parts.get('heart');
      if (heart) heart.mesh.rotation.x = Math.sin(elapsed * 2.2) * 0.03;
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
