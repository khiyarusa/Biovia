import { describe, expect, it } from 'vitest';
import { actionPotentialPosition, myelinEffect, simulateSynapse } from '@/sim/neuron';
import { BRAIN_REGIONS, brainRegionById } from '@/content/brain';

describe('neuron and brain', () => {
  it('excitatory input raises firing and inhibitory calms it', () => {
    const exc = simulateSynapse({ excitatory: 9, inhibitory: 1, caffeineLevel: 0 });
    const inh = simulateSynapse({ excitatory: 1, inhibitory: 9, caffeineLevel: 0 });
    expect(exc.firingRate).toBeGreaterThan(inh.firingRate);
    expect(exc.vesiclesReleased).toBeGreaterThan(0);
    expect(inh.firingRate).toBeLessThanOrEqual(4);
  });
  it('bounded pulse and myelination speed factor', () => {
    expect(actionPotentialPosition(0.5)).toBe(0.5);
    expect(actionPotentialPosition(2)).toBe(1);
    expect(myelinEffect(true, 4)).toBeLessThan(myelinEffect(false, 4));
  });
  it('brain atlas includes all key regions with sources and both languages', () => {
    for (const id of [
      'frontal',
      'parietal',
      'temporal',
      'occipital',
      'cerebellum',
      'brainstem',
      'hippocampus',
      'amygdala',
    ]) {
      const r = brainRegionById(id);
      expect(r, id).toBeDefined();
      expect(r!.name.fa.length).toBeGreaterThan(0);
      expect(r!.source.length).toBeGreaterThan(3);
    }
    expect(BRAIN_REGIONS).toHaveLength(8);
  });
});
