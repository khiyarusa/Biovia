import * as THREE from 'three';
import { QUALITY_PRESETS, type QualityTier } from '@/features/quality/quality';

export interface PostChain {
  dof: boolean;
  bloom: boolean;
  fxaa: boolean;
  vignette: boolean;
  grain: boolean;
  envMap: boolean;
  order: string[];
}

/** Effects are shed in this order when the frame budget is breached. */
export const POST_DISABLE_ORDER = ['grain', 'vignette', 'bloom', 'dof', 'fxaa'] as const;

export function postChainFor(tier: QualityTier, enabled = true): PostChain {
  const p = QUALITY_PRESETS[tier];
  const on = enabled;
  return {
    dof: p.dof && on,
    bloom: p.bloom && on,
    fxaa: p.fxaa && on,
    vignette: p.vignette && on,
    grain: p.grain && on,
    envMap: p.envMap,
    order: ['render', 'dof', 'bloom', 'fxaa', 'vignette', 'grain'],
  };
}

export function nextPostToDisable(chain: PostChain): keyof PostChain | null {
  for (const key of POST_DISABLE_ORDER) if (chain[key]) return key;
  return null;
}

/** Cheap procedural equirect environment probe for PBR reflections (not SSR/ray-tracing). */
export function createEnvProbeTexture(): THREE.DataTexture {
  const w = 64;
  const h = 32;
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const v = y / h;
      const u = x / w;
      const top = Math.max(0, 1 - v * 2);
      const warm = Math.exp(-((u - 0.72) ** 2) * 24) * Math.exp(-((v - 0.45) ** 2) * 18);
      const cool = Math.exp(-((u - 0.2) ** 2) * 18) * Math.exp(-((v - 0.55) ** 2) * 12);
      data[i] = Math.min(255, Math.round(18 + top * 42 + warm * 150));
      data[i + 1] = Math.min(255, Math.round(40 + top * 90 + cool * 90));
      data[i + 2] = Math.min(255, Math.round(52 + top * 86 + cool * 130));
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
