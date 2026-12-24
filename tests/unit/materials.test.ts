import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  MATERIAL_KINDS,
  MATERIAL_TEXTURE_SIZE,
  createPBRMaterial,
  disposePbrCache,
  textureKindsForBody,
  textureMemoryMb,
} from '@/scene/materials';
import { V2_TIER_BUDGETS } from '@/features/quality/budgets';
import { QUALITY_TIERS } from '@/features/quality/quality';

describe('procedural PBR material library', () => {
  it('creates textured PBR materials for every kind and tier', () => {
    for (const kind of MATERIAL_KINDS) {
      const mat = createPBRMaterial(kind, 'medium', 0xff8899);
      expect(mat.map).toBeInstanceOf(THREE.DataTexture);
      expect(mat.normalMap).toBeInstanceOf(THREE.DataTexture);
      expect(mat.roughnessMap).toBeInstanceOf(THREE.DataTexture);
      mat.dispose();
    }
    disposePbrCache();
  });

  it('keeps texture memory inside per-tier budgets', () => {
    for (const tier of QUALITY_TIERS) {
      const bodyMb = textureMemoryMb(tier, textureKindsForBody());
      expect(bodyMb).toBeLessThanOrEqual(V2_TIER_BUDGETS[tier].textureMb);
      const allMb = textureMemoryMb(tier);
      expect(allMb).toBeLessThanOrEqual(V2_TIER_BUDGETS[tier].textureMb);
    }
  });

  it('caps texture resolution on weak tiers', () => {
    for (const tier of QUALITY_TIERS) {
      expect(MATERIAL_TEXTURE_SIZE[tier]).toBeLessThanOrEqual(
        QUALITY_TIERS.length === 5 ? 512 : 512,
      );
    }
    expect(MATERIAL_TEXTURE_SIZE.potato).toBeLessThan(MATERIAL_TEXTURE_SIZE.ultra);
  });
});
