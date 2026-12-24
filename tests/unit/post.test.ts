import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  POST_DISABLE_ORDER,
  createEnvProbeTexture,
  nextPostToDisable,
  postChainFor,
} from '@/scene/post';

describe('per-tier post-processing chain', () => {
  it('maps effects to tiers and user toggle', () => {
    const ultra = postChainFor('ultra', true);
    expect(ultra.dof).toBe(true);
    expect(ultra.bloom).toBe(true);
    expect(ultra.fxaa).toBe(true);
    expect(ultra.grain).toBe(true);
    const potato = postChainFor('potato', true);
    expect(potato.dof).toBe(false);
    expect(potato.bloom).toBe(false);
    expect(potato.fxaa).toBe(false);
    expect(potato.vignette).toBe(false);
    const off = postChainFor('ultra', false);
    expect(off.dof).toBe(false);
    expect(off.bloom).toBe(false);
    expect(off.fxaa).toBe(false);
    expect(off.grain).toBe(false);
  });
  it('defines automatic disable order when frame budget is breached', () => {
    const chain = postChainFor('high', true);
    expect(nextPostToDisable(chain)).toBe('grain');
    expect(POST_DISABLE_ORDER.at(-1)).toBe('fxaa');
    const allOff = {
      ...chain,
      dof: false,
      bloom: false,
      fxaa: false,
      vignette: false,
      grain: false,
    };
    expect(nextPostToDisable(allOff)).toBeNull();
  });
  it('creates a procedural environment probe texture for reflections', () => {
    const tex = createEnvProbeTexture();
    expect(tex).toBeInstanceOf(THREE.DataTexture);
    expect(tex.mapping).toBe(THREE.EquirectangularReflectionMapping);
    expect(tex.image.width).toBe(64);
    tex.dispose();
  });
});
