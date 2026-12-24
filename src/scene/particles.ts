import * as THREE from 'three';
import { createPBRMaterial } from '@/scene/materials';
import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

/** Per-tier instanced erythrocyte count (also capped by maxInstances). */
export function bloodCellCountFor(tier: QualityTier): number {
  const q = QUALITY_PRESETS[tier];
  return Math.max(12, Math.min(260, q.maxInstances, Math.round(q.maxParticles * 1.2)));
}

/**
 * GPU-animated instanced blood cells. Instance matrices are uploaded once;
 * drift/pulse happens in the vertex shader via uTime so no per-particle CPU
 * loop runs each frame (important on potato/low tiers).
 */
export function createBloodCells(tier: QualityTier): {
  mesh: THREE.InstancedMesh;
  setTime: (elapsed: number) => void;
  setCount: (tier: QualityTier) => void;
  dispose: () => void;
} {
  const maxCells = bloodCellCountFor(tier);
  const geo = new THREE.SphereGeometry(0.022, 6, 5);
  const seeds = new Float32Array(maxCells);
  for (let i = 0; i < maxCells; i++) seeds[i] = (i * 0.173) % 1;
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

  const mat = createPBRMaterial('blood', tier, 0xd7263d);
  const shaderState = { uTime: { value: 0 } };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shaderState.uTime;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aSeed;
        uniform float uTime;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float drift = uTime * 0.22 + aSeed * 6.283;
        transformed.y += sin(drift * 2.1 + aSeed * 9.0) * 0.008;
        transformed.x += cos(drift * 1.4 + aSeed * 5.0) * 0.004;
        float pulse = 1.0 + 0.14 * sin(uTime * 1.6 + aSeed * 12.0);
        transformed *= pulse;`,
      );
  };
  mat.customProgramCacheKey = () => 'biovia-blood-cells-v1';

  const mesh = new THREE.InstancedMesh(geo, mat, maxCells);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < maxCells; i++) {
    const t = (i / Math.max(1, maxCells)) * Math.PI * 2;
    const ring = 1 + 0.18 * Math.sin(i * 1.7);
    dummy.position.set(
      Math.cos(t) * 0.45 * ring,
      1.1 + Math.sin(t * 2.1 + i) * 0.36,
      Math.sin(t) * 0.26,
    );
    const s = 0.7 + 0.5 * Math.abs(Math.sin(i * 0.37));
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false;
  mesh.count = bloodCellCountFor(tier);

  return {
    mesh,
    setTime: (elapsed: number) => {
      shaderState.uTime.value = elapsed;
    },
    setCount: (nextTier: QualityTier) => {
      mesh.count = bloodCellCountFor(nextTier);
      // Keep within the tier preset even if it was configured lower.
      mesh.count = Math.min(mesh.count, QUALITY_PRESETS[nextTier].maxInstances);
    },
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

/**
 * GPU-instanced ambient motes (dust/light motes in plasma): a single Points
 * draw call whose drift and twinkle happen entirely in the vertex shader.
 */
export function createAmbientMotes(tier: QualityTier): {
  points: THREE.Points;
  setTime: (elapsed: number) => void;
  setCount: (tier: QualityTier) => void;
  dispose: () => void;
} {
  const q = QUALITY_PRESETS[tier];
  const maxMotes = Math.max(1, q.maxParticles);
  const positions = new Float32Array(maxMotes * 3);
  const seeds = new Float32Array(maxMotes);
  for (let i = 0; i < maxMotes; i++) {
    const a = (i * 2.399963) % (Math.PI * 2);
    const r = 0.45 + ((i * 0.618) % 1) * 1.15;
    positions[i * 3] = Math.cos(a) * r * (i % 2 ? 1 : 0.75);
    positions[i * 3 + 1] = 0.25 + ((i * 0.37) % 1) * 2.05;
    positions[i * 3 + 2] = Math.sin(a) * r * 0.7;
    seeds[i] = (i * 0.173) % 1;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geo.setDrawRange(0, maxMotes);
  const uniforms = {
    uTime: { value: 0 },
    uCalm: { value: 0 },
    uPixelRatio: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms,
    vertexShader: `
      attribute float aSeed;
      uniform float uTime;
      uniform float uCalm;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        float motion = 1.0 - uCalm * 0.9;
        p.y += sin(uTime * 0.35 * motion + aSeed * 6.283) * 0.08 * motion;
        p.x += cos(uTime * 0.22 * motion + aSeed * 9.1) * 0.06 * motion;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vAlpha = 0.35 + 0.45 * abs(sin(uTime * 0.8 * motion + aSeed * 12.0));
        gl_PointSize = (10.0 + aSeed * 14.0) * uPixelRatio / max(1.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float d = length(q);
        if (d > 0.5) discard;
        float glow = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(0.55, 0.95, 0.86, glow * vAlpha * 0.55);
      }
    `,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  return {
    points,
    setTime: (elapsed: number) => {
      uniforms.uTime.value = elapsed;
    },
    setCount: (nextTier: QualityTier) => {
      geo.setDrawRange(0, Math.max(1, Math.min(maxMotes, QUALITY_PRESETS[nextTier].maxParticles)));
    },
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

/** Frame pause rule: stop scene updates when tab hidden or canvas off-screen. */
export function shouldPauseFrame(hidden: boolean, canvasVisible: boolean): boolean {
  return hidden || !canvasVisible;
}
