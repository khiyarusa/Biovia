import * as THREE from 'three';
import type { QualityTier } from '@/features/quality/quality';

export type MaterialKind =
  'skin' | 'organ' | 'muscle' | 'bone' | 'membrane' | 'cytoplasm' | 'blood' | 'plant' | 'microbe';

export const MATERIAL_KINDS: MaterialKind[] = [
  'skin',
  'organ',
  'muscle',
  'bone',
  'membrane',
  'cytoplasm',
  'blood',
  'plant',
  'microbe',
];

/** Per-tier procedural texture resolution cap (keeps memory inside budgets-v2). */
export const MATERIAL_TEXTURE_SIZE: Record<QualityTier, number> = {
  potato: 32,
  low: 64,
  medium: 128,
  high: 256,
  ultra: 512,
};

interface KindLook {
  roughness: number;
  clearcoat: number;
  sheen: number;
  sheenColor: number;
  transmission: number;
  metalness: number;
  opacity: number;
}

const LOOKS: Record<MaterialKind, KindLook> = {
  skin: {
    roughness: 0.56,
    clearcoat: 0.18,
    sheen: 0.5,
    sheenColor: 0xffd8cc,
    transmission: 0,
    metalness: 0.01,
    opacity: 1,
  },
  organ: {
    roughness: 0.34,
    clearcoat: 0.7,
    sheen: 0.3,
    sheenColor: 0xffd2cc,
    transmission: 0,
    metalness: 0.02,
    opacity: 1,
  },
  muscle: {
    roughness: 0.46,
    clearcoat: 0.25,
    sheen: 0.55,
    sheenColor: 0xffb3a7,
    transmission: 0,
    metalness: 0.02,
    opacity: 1,
  },
  bone: {
    roughness: 0.62,
    clearcoat: 0.15,
    sheen: 0.2,
    sheenColor: 0xfff6e0,
    transmission: 0,
    metalness: 0,
    opacity: 1,
  },
  membrane: {
    roughness: 0.22,
    clearcoat: 0.9,
    sheen: 0.4,
    sheenColor: 0xa7f3e3,
    transmission: 0.28,
    metalness: 0,
    opacity: 0.86,
  },
  cytoplasm: {
    roughness: 0.28,
    clearcoat: 0.5,
    sheen: 0.2,
    sheenColor: 0xd8fbe8,
    transmission: 0.15,
    metalness: 0,
    opacity: 0.92,
  },
  blood: {
    roughness: 0.3,
    clearcoat: 0.6,
    sheen: 0.2,
    sheenColor: 0xffb4b4,
    transmission: 0,
    metalness: 0.02,
    opacity: 1,
  },
  plant: {
    roughness: 0.52,
    clearcoat: 0.3,
    sheen: 0.35,
    sheenColor: 0xd9f99d,
    transmission: 0,
    metalness: 0,
    opacity: 1,
  },
  microbe: {
    roughness: 0.44,
    clearcoat: 0.45,
    sheen: 0.25,
    sheenColor: 0xc7d2fe,
    transmission: 0.08,
    metalness: 0,
    opacity: 1,
  },
};

function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number, seed: number): number {
  return (
    smoothNoise(x, y, seed) * 0.55 +
    smoothNoise(x * 2.1, y * 2.1, seed + 3) * 0.3 +
    smoothNoise(x * 4.3, y * 4.3, seed + 7) * 0.15
  );
}

function kindHeight(kind: MaterialKind, u: number, v: number): number {
  switch (kind) {
    case 'bone':
      return 0.5 + 0.5 * Math.sin(v * 42 + fbm(u * 4, v * 3, 11) * 3);
    case 'muscle':
      return 0.5 + 0.5 * Math.sin(u * 34 + fbm(u * 5, v * 5, 21) * 4);
    case 'membrane':
      return Math.abs(fbm(u * 6, v * 6, 31) - 0.5) * 2;
    case 'organ':
      return fbm(u * 7, v * 7, 41) * 0.75 + 0.25 * Math.sin(u * 26 + v * 18);
    case 'blood':
      return fbm(u * 10, v * 10, 51);
    case 'plant':
      return 0.5 + 0.5 * Math.sin(v * 30 + fbm(u * 3, v * 3, 61) * 2.5);
    case 'skin':
      return fbm(u * 12, v * 12, 71) * 0.6 + smoothNoise(u * 30, v * 30, 73) * 0.4;
    case 'cytoplasm':
      return fbm(u * 8, v * 8, 81);
    case 'microbe':
      return fbm(u * 9, v * 9, 91);
  }
}

interface TextureSet {
  map: THREE.DataTexture;
  normalMap: THREE.DataTexture;
  roughnessMap: THREE.DataTexture;
}

const cache = new Map<string, TextureSet>();

function makeTexture(
  data: Uint8Array<ArrayBuffer>,
  size: number,
  colorSpace: THREE.ColorSpace = THREE.NoColorSpace,
): THREE.DataTexture {
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = colorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildTextures(kind: MaterialKind, size: number): TextureSet {
  const key = `${kind}:${size}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const count = size * size * 4;
  const albedo = new Uint8Array(count);
  const normal = new Uint8Array(count);
  const rough = new Uint8Array(count);
  const seed = MATERIAL_KINDS.indexOf(kind) * 17 + 5;
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      h[y * size + x] = kindHeight(kind, x / size, y / size);
    }
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const height = h[y * size + x]!;
      const grain = fbm((x / size) * 16, (y / size) * 16, seed);
      const albedoVal = Math.round(150 + grain * 80 + (height - 0.5) * 40);
      albedo[i] = Math.max(0, Math.min(255, albedoVal));
      albedo[i + 1] = Math.max(0, Math.min(255, albedoVal - 6));
      albedo[i + 2] = Math.max(0, Math.min(255, albedoVal - 2));
      albedo[i + 3] = 255;
      const xl = h[y * size + ((x - 1 + size) % size)]!;
      const xr = h[y * size + ((x + 1) % size)]!;
      const yu = h[((y - 1 + size) % size) * size + x]!;
      const yd = h[((y + 1) % size) * size + x]!;
      const nx = (xl - xr) * 2.4;
      const ny = (yu - yd) * 2.4;
      const nz = 1;
      const inv = 1 / Math.hypot(nx, ny, nz);
      normal[i] = Math.round((nx * inv * 0.5 + 0.5) * 255);
      normal[i + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
      normal[i + 2] = Math.round((nz * inv * 0.5 + 0.5) * 255);
      normal[i + 3] = 255;
      const r = Math.round(90 + grain * 130);
      rough[i] = r;
      rough[i + 1] = r;
      rough[i + 2] = r;
      rough[i + 3] = 255;
    }
  }
  const set: TextureSet = {
    map: makeTexture(albedo, size, THREE.SRGBColorSpace),
    normalMap: makeTexture(normal, size),
    roughnessMap: makeTexture(rough, size),
  };
  cache.set(key, set);
  return set;
}

export function createPBRMaterial(
  kind: MaterialKind,
  tier: QualityTier,
  color = 0xffffff,
  emissive = 0x000000,
): THREE.MeshPhysicalMaterial {
  const look = LOOKS[kind];
  const size = MATERIAL_TEXTURE_SIZE[tier];
  const tex = buildTextures(kind, size);
  const weak = tier === 'potato' || tier === 'low';
  return new THREE.MeshPhysicalMaterial({
    color,
    map: tex.map,
    normalMap: tex.normalMap,
    normalScale: new THREE.Vector2(weak ? 0.5 : 0.9, weak ? 0.5 : 0.9),
    roughnessMap: tex.roughnessMap,
    roughness: look.roughness,
    metalness: look.metalness,
    clearcoat: weak ? 0.1 : look.clearcoat,
    clearcoatRoughness: 0.26,
    sheen: weak ? 0 : look.sheen,
    sheenColor: new THREE.Color(look.sheenColor),
    transmission: !weak && kind === 'membrane' ? look.transmission : 0,
    thickness: kind === 'membrane' ? 0.35 : 0,
    transparent: look.opacity < 1 || (!weak && kind === 'membrane'),
    opacity: look.opacity,
    emissive,
    emissiveIntensity: 0.15,
  });
}

/** Authored procedural texture kinds actually used by a scene. */
export function textureKindsForBody(): MaterialKind[] {
  return ['skin', 'organ', 'blood'];
}

/** Approximate GPU texture memory in MB for the given kinds at a tier. */
export function textureMemoryMb(tier: QualityTier, kinds: MaterialKind[] = MATERIAL_KINDS): number {
  const size = MATERIAL_TEXTURE_SIZE[tier];
  const unique = new Set(kinds);
  const bytesPerTexture = size * size * 4;
  // 3 maps + mip chain factor 4/3
  return Number(((unique.size * bytesPerTexture * 3 * (4 / 3)) / (1024 * 1024)).toFixed(2));
}

/** Frees cached procedural textures (called when a scene disposes). */
export function disposePbrCache(): void {
  for (const set of cache.values()) {
    set.map.dispose();
    set.normalMap.dispose();
    set.roughnessMap.dispose();
  }
  cache.clear();
}

export function glossyOrganMaterial(
  color: number,
  emissive = 0x000000,
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.32,
    metalness: 0.02,
    clearcoat: 0.8,
    clearcoatRoughness: 0.25,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xffd6cc),
    emissive,
    emissiveIntensity: 0.15,
  });
}

/** Legacy helper kept for the 2D/fallback and tests; new scenes use createPBRMaterial. */
export function tissueMaterial(color: number, qualityLevel: number): THREE.MeshPhysicalMaterial {
  const tier: QualityTier = ['potato', 'low', 'medium', 'high', 'ultra'][
    qualityLevel
  ] as QualityTier;
  return createPBRMaterial('skin', tier ?? 'medium', color);
}

export function fresnelShellMaterial(color: number): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { rimColor: { value: new THREE.Color(color) } },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 rimColor;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
        gl_FragColor = vec4(rimColor * rim, rim * 0.8);
      }
    `,
  });
}

/**
 * Approximate subsurface scattering for skin: an additive warm rim shell that
 * brightens grazing angles where light scatters through tissue. Not a real
 * diffusion/SSS shader; labelled `[Simplification]` in the stage report and
 * skipped on weak tiers to save a draw call.
 */
export function skinSubsurfaceMaterial(strength = 1): THREE.ShaderMaterial | null {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      rimColor: { value: new THREE.Color(0xffb59a) },
      strength: { value: strength },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 rimColor;
      uniform float strength;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
        gl_FragColor = vec4(rimColor * rim, rim * 0.55 * strength);
      }
    `,
  });
}

export function disposeMaterial(mat: THREE.Material): void {
  mat.dispose();
}
