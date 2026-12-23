import * as THREE from 'three';
import { fresnelShellMaterial, glossyOrganMaterial, tissueMaterial } from '@/scene/materials';
import type { QualityTier } from '@/features/quality/quality';
import { QUALITY_PRESETS } from '@/features/quality/quality';

export interface OrganSpec {
  id: string;
  nameEn: string;
  nameFa: string;
  color: number;
  position: [number, number, number];
  scale: [number, number, number];
  geometry: 'sphere' | 'capsule' | 'box' | 'cylinder';
}

export const CORE_ORGANS: OrganSpec[] = [
  {
    id: 'brain',
    nameEn: 'Brain',
    nameFa: 'مغز',
    color: 0xc9a7e8,
    position: [0, 1.78, 0],
    scale: [0.24, 0.22, 0.24],
    geometry: 'sphere',
  },
  {
    id: 'heart',
    nameEn: 'Heart',
    nameFa: 'قلب',
    color: 0xd94b5b,
    position: [0.14, 1.24, 0.08],
    scale: [0.13, 0.17, 0.13],
    geometry: 'sphere',
  },
  {
    id: 'lungs',
    nameEn: 'Lungs',
    nameFa: 'شش‌ها',
    color: 0xf2a6b8,
    position: [0, 1.3, -0.02],
    scale: [0.28, 0.24, 0.17],
    geometry: 'sphere',
  },
  {
    id: 'liver',
    nameEn: 'Liver',
    nameFa: 'کبد',
    color: 0x9a5b3b,
    position: [-0.12, 1.05, 0.06],
    scale: [0.2, 0.1, 0.14],
    geometry: 'sphere',
  },
  {
    id: 'kidneys',
    nameEn: 'Kidneys',
    nameFa: 'کلیه‌ها',
    color: 0x8f4d7a,
    position: [0, 0.9, -0.08],
    scale: [0.22, 0.09, 0.08],
    geometry: 'sphere',
  },
  {
    id: 'stomach',
    nameEn: 'Stomach',
    nameFa: 'معده',
    color: 0xe0a55a,
    position: [0.13, 0.92, 0.08],
    scale: [0.13, 0.13, 0.1],
    geometry: 'sphere',
  },
];

export interface BodySceneResult {
  group: THREE.Group;
  organMeshes: THREE.Mesh[];
  bloodCells: THREE.InstancedMesh;
  update: (elapsed: number, tier: QualityTier) => void;
  dispose: () => void;
}

function geometryFor(kind: OrganSpec['geometry']): THREE.BufferGeometry {
  if (kind === 'capsule') return new THREE.CapsuleGeometry(0.11, 0.38, 6, 12);
  if (kind === 'box') return new THREE.BoxGeometry(0.24, 0.3, 0.16);
  if (kind === 'cylinder') return new THREE.CylinderGeometry(0.12, 0.14, 0.42, 14);
  return new THREE.SphereGeometry(1, 22, 18);
}

export function buildBodyScene(tier: QualityTier): BodySceneResult {
  const group = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const q = QUALITY_PRESETS[tier];
  const qualityLevel = ['potato', 'low', 'medium', 'high', 'ultra'].indexOf(tier);

  const bodyGeo = new THREE.CapsuleGeometry(0.42, 0.95, 8, 20);
  const torsoMat = tissueMaterial(0x8fd3c1, qualityLevel);
  const torso = new THREE.Mesh(bodyGeo, torsoMat);
  torso.position.set(0, 1.1, 0);
  torso.scale.set(1, 1, 0.72);
  group.add(torso);
  disposables.push(bodyGeo, torsoMat);

  const headGeo = new THREE.SphereGeometry(0.25, 24, 20);
  const headMat = glossyOrganMaterial(0xcfe8de);
  const head = new THREE.Mesh(headGeo, headMat);
  head.position.set(0, 1.78, 0);
  group.add(head);
  disposables.push(headGeo, headMat);

  for (const side of [-1, 1]) {
    const armGeo = new THREE.CapsuleGeometry(0.095, 0.62, 6, 12);
    const armMat = tissueMaterial(0x8fd3c1, qualityLevel);
    const arm = new THREE.Mesh(armGeo, armMat);
    arm.position.set(side * 0.54, 1.15, 0);
    arm.rotation.z = side * -0.18;
    group.add(arm);
    disposables.push(armGeo, armMat);
    const legGeo = new THREE.CapsuleGeometry(0.13, 0.62, 6, 12);
    const leg = new THREE.Mesh(legGeo, armMat);
    leg.position.set(side * 0.2, 0.36, 0);
    group.add(leg);
    disposables.push(legGeo);
  }

  const organMeshes: THREE.Mesh[] = [];
  for (const spec of CORE_ORGANS) {
    const geo = geometryFor(spec.geometry);
    const mat = glossyOrganMaterial(spec.color);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...spec.position);
    mesh.scale.set(...spec.scale);
    mesh.userData.entityId = spec.id;
    mesh.name = spec.id;
    // LOD: high-detail visible near, simplified sphere when far.
    const lod = new THREE.LOD();
    lod.addLevel(mesh, 0);
    const lowGeo = new THREE.SphereGeometry(1, 8, 6);
    const low = new THREE.Mesh(lowGeo, mat);
    low.position.copy(mesh.position);
    low.scale.copy(mesh.scale);
    low.userData.entityId = spec.id;
    lod.addLevel(low, 3.5);
    group.add(lod);
    organMeshes.push(mesh);
    disposables.push(geo, mat, lowGeo);

    if (spec.id === 'heart' && qualityLevel >= 2) {
      const shell = new THREE.Mesh(geo, fresnelShellMaterial(0xff8a8a));
      shell.position.copy(mesh.position);
      shell.scale.copy(mesh.scale).multiplyScalar(1.08);
      shell.userData.entityId = spec.id;
      group.add(shell);
      disposables.push(shell.material);
    }
  }

  const maxCells = Math.min(260, q.maxInstances);
  const cellGeo = new THREE.SphereGeometry(0.022, 6, 5);
  const cellMat = new THREE.MeshStandardMaterial({ color: 0xd7263d, roughness: 0.4 });
  const bloodCells = new THREE.InstancedMesh(cellGeo, cellMat, maxCells);
  bloodCells.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  group.add(bloodCells);
  disposables.push(cellGeo, cellMat);

  const dummy = new THREE.Object3D();
  let lastTier = tier;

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
  };

  return {
    group,
    organMeshes,
    bloodCells,
    update,
    dispose: () => {
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
}
