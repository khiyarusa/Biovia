import * as THREE from 'three';
import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

export interface LightingConfig {
  background: number;
  fogColor: number;
  fogDensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  keyColor: number;
  keyIntensity: number;
  keyPosition: [number, number, number];
  fillColor: number;
  fillIntensity: number;
  fillPosition: [number, number, number];
  rimColor: number;
  rimIntensity: number;
  rimPosition: [number, number, number];
  exposure: number;
  shadowMapSize: number;
  shadows: boolean;
  shafts: boolean;
  shaftOpacity: number;
}

/**
 * Cinematic lighting rig per tier. Weak tiers keep the art-directed teal/rose
 * mood with cheaper techniques (no shadows, no shafts, lower exposure lift).
 */
export function lightingFor(tier: QualityTier): LightingConfig {
  const preset = QUALITY_PRESETS[tier];
  const strong = tier === 'high' || tier === 'ultra';
  const mid = tier === 'medium';
  return {
    background: 0x081a17,
    fogColor: 0x071713,
    fogDensity: strong ? 0.036 : mid ? 0.03 : 0.022,
    hemiSky: 0xf2fffb,
    hemiGround: 0x0c211b,
    hemiIntensity: strong ? 1.05 : 1.15,
    keyColor: 0xfff6ec,
    keyIntensity: strong ? 2.5 : 2.1,
    keyPosition: [2.4, 4, 3.2],
    fillColor: 0x74d6ff,
    fillIntensity: strong ? 0.55 : 0.35,
    fillPosition: [-2.8, 1.8, 2.6],
    rimColor: 0x74f0d1,
    rimIntensity: strong ? 1.35 : 1.0,
    rimPosition: [-3, 1.5, -2.4],
    exposure: strong ? 1.12 : 1.05,
    shadowMapSize: preset.shadowMapSize,
    shadows: preset.shadows,
    shafts: preset.volumetric,
    shaftOpacity: tier === 'ultra' ? 0.16 : 0.11,
  };
}

/** Exposure adapts slightly as the camera zooms in/out for a cinematic feel. */
export function exposureFor(cfg: LightingConfig, radius: number): number {
  const clamped = Math.max(1.4, Math.min(8, radius));
  const lift = 1 + Math.log(clamped / 4) * 0.08;
  return Number((cfg.exposure * Math.max(0.9, Math.min(1.15, lift))).toFixed(3));
}

export function createLightShafts(opacity: number): {
  group: THREE.Group;
  update: (elapsed: number) => void;
  dispose: () => void;
} {
  const group = new THREE.Group();
  group.name = 'light-shafts';
  const disposables: Array<{ dispose: () => void }> = [];
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      opacity: { value: opacity },
      tint: { value: new THREE.Color(0x8cf6dc) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float opacity;
      uniform vec3 tint;
      varying vec2 vUv;
      void main() {
        float edge = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
        float fall = smoothstep(1.0, 0.15, vUv.y);
        gl_FragColor = vec4(tint, edge * fall * opacity);
      }
    `,
  });
  disposables.push(material);
  const configs: Array<{ pos: [number, number, number]; rot: number; scale: number }> = [
    { pos: [1.4, 2.4, -1.2], rot: 0.35, scale: 1.0 },
    { pos: [-1.7, 2.8, -1.6], rot: -0.45, scale: 1.25 },
    { pos: [0.2, 3.0, 1.4], rot: 0.1, scale: 0.8 },
  ];
  for (const c of configs) {
    const geo = new THREE.PlaneGeometry(1.4, 5.2, 1, 1);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(...c.pos);
    mesh.rotation.z = c.rot;
    mesh.scale.setScalar(c.scale);
    group.add(mesh);
    disposables.push(geo);
  }
  return {
    group,
    update: (elapsed: number) => {
      group.children.forEach((child, i) => {
        child.rotation.y = Math.sin(elapsed * 0.14 + i * 1.7) * 0.35;
      });
    },
    dispose: () => {
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
}
