import * as THREE from 'three';
import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

/**
 * One-draw-call GPU organ FX layer:
 *  - region 0: heart blood-flow stream (warm red)
 *  - region 1: lung alveoli hint + airflow (soft pink)
 *  - region 2: liver/kidney filtration drift (amber/violet)
 *  - region 3: brain neuron pulse sparkles (violet)
 * Positions are authored once; all motion is vertex-shader driven by uTime.
 */
export interface OrganCenters {
  heart: [number, number, number];
  lungs: [number, number, number];
  brain: [number, number, number];
  liver: [number, number, number];
  kidneys: [number, number, number];
}

export function organFxCountFor(tier: QualityTier): number {
  const q = QUALITY_PRESETS[tier];
  return Math.max(8, Math.min(q.maxParticles, Math.round(q.maxParticles * 0.75)));
}

export function createOrganFx(
  tier: QualityTier,
  centers: OrganCenters,
): {
  points: THREE.Points;
  setTime: (elapsed: number) => void;
  dispose: () => void;
} {
  const count = organFxCountFor(tier);
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const regions = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const palette: Array<[number, number, number]> = [
    [1.0, 0.24, 0.3], // heart flow
    [1.0, 0.68, 0.78], // lung alveoli
    [0.98, 0.68, 0.32], // liver filtration
    [0.72, 0.45, 1.0], // brain pulse
    [0.76, 0.36, 0.9], // kidney filtration
  ];
  for (let i = 0; i < count; i++) {
    const region = i % 5;
    const center =
      region === 0
        ? centers.heart
        : region === 1
          ? centers.lungs
          : region === 2
            ? centers.liver
            : region === 3
              ? centers.brain
              : centers.kidneys;
    const a = (i * 2.399963) % (Math.PI * 2);
    const r = 0.08 + ((i * 0.618) % 1) * 0.16;
    positions[i * 3] = center[0] + Math.cos(a) * r;
    positions[i * 3 + 1] = center[1] + (((i * 0.37) % 1) - 0.5) * 0.24;
    positions[i * 3 + 2] = center[2] + 0.05 + Math.sin(a) * r * 0.7;
    seeds[i] = (i * 0.173) % 1;
    regions[i] = region;
    const c = palette[region]!;
    colors[i * 3] = c[0];
    colors[i * 3 + 1] = c[1];
    colors[i * 3 + 2] = c[2];
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  geo.setAttribute('aRegion', new THREE.BufferAttribute(regions, 1));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setDrawRange(0, count);
  const uniforms = { uTime: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms,
    vertexShader: `
      attribute float aSeed;
      attribute float aRegion;
      attribute vec3 aColor;
      uniform float uTime;
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vec3 p = position;
        float t = uTime * (0.6 + aSeed * 0.5);
        if (aRegion < 0.5) {
          // heart: tight swirling stream
          p.x += cos(t * 1.6 + aSeed * 6.283) * 0.045;
          p.y += sin(t * 1.9 + aSeed * 9.1) * 0.055;
          p.z += sin(t * 1.2 + aSeed * 3.7) * 0.035;
        } else if (aRegion < 1.5) {
          // lungs: slow breathing rise/fall
          p.x += sin(t * 0.9 + aSeed * 4.0) * 0.03;
          p.y += sin(t * 0.8 + aSeed * 6.0) * 0.06;
        } else if (aRegion < 2.5) {
          // liver: filtration drift downward
          p.y -= fract(t * 0.18 + aSeed) * 0.08;
          p.x += sin(t * 1.1 + aSeed * 5.0) * 0.02;
        } else if (aRegion < 3.5) {
          // brain: pulsing sparkle
          p.x += sin(t * 2.4 + aSeed * 8.0) * 0.025;
          p.y += cos(t * 2.0 + aSeed * 5.0) * 0.025;
        } else {
          // kidneys: filter downward
          p.y -= fract(t * 0.22 + aSeed) * 0.06;
          p.z += sin(t * 1.3 + aSeed * 6.0) * 0.02;
        }
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float twinkle = 0.35 + 0.65 * abs(sin(t * 2.1 + aSeed * 12.0));
        vAlpha = twinkle;
        vColor = aColor;
        gl_PointSize = (8.0 + aSeed * 10.0) / max(1.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float d = length(q);
        if (d > 0.5) discard;
        float glow = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(vColor, glow * vAlpha * 0.7);
      }
    `,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = 1;
  return {
    points,
    setTime: (elapsed: number) => {
      uniforms.uTime.value = elapsed;
    },
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}
