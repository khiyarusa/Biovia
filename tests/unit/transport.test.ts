import { describe, expect, it } from 'vitest';
import { DEFAULT_TRANSPORT, simulateTransport, stepTransport } from '@/sim/transport';
import { CELL_TYPES, MISCONCEPTIONS, ORGANELLES, organelleParticleCount } from '@/content/cells';
import { validateCellData } from '@/content/cellsSchema';

describe('cell content schema', () => {
  it('validates all six cell types and 12 organelles', () => {
    const parsed = validateCellData({
      cellTypes: CELL_TYPES,
      organelles: ORGANELLES,
      misconceptions: MISCONCEPTIONS,
    });
    expect(parsed.cellTypes).toHaveLength(6);
    expect(parsed.organelles.length).toBeGreaterThanOrEqual(12);
  });
  it('plant cells have mitochondria while bacteria do not', () => {
    const mito = ORGANELLES.find((o) => o.id === 'mitochondria')!;
    expect(mito.presentIn.plant).toBe(true);
    expect(mito.presentIn.animal).toBe(true);
    expect(mito.presentIn.bacteria).toBe(false);
    expect(mito.presentIn.neuron).toBe(true);
    expect(mito.presentIn['red-blood']).toBe(false);
  });
  it('rejects duplicate organelles', () => {
    const dup = [...ORGANELLES, ORGANELLES[0]!];
    expect(() =>
      validateCellData({ cellTypes: CELL_TYPES, organelles: dup, misconceptions: [] }),
    ).toThrow(/Duplicate/);
  });
});

describe('transport simulation', () => {
  it('diffusion moves from high to low concentration without ATP', () => {
    const r = simulateTransport({ ...DEFAULT_TRANSPORT, mode: 'diffusion', outside: 6, inside: 2 });
    expect(r.direction).toBe(1);
    expect(r.rate).toBeGreaterThan(0);
    expect(r.atpUsed).toBe(0);
  });
  it('diffusion reaches equilibrium with no net flow', () => {
    const r = simulateTransport({ ...DEFAULT_TRANSPORT, mode: 'diffusion', outside: 4, inside: 4 });
    expect(r.direction).toBe(0);
    expect(r.rate).toBe(0);
  });
  it('hypertonic outside pulls water out; hypotonic pushes water in', () => {
    const hyper = simulateTransport({ ...DEFAULT_TRANSPORT, mode: 'osmosis', tonicity: 0.8 });
    const hypo = simulateTransport({ ...DEFAULT_TRANSPORT, mode: 'osmosis', tonicity: -0.8 });
    expect(hyper.direction).toBe(-1);
    expect(hypo.direction).toBe(1);
    expect(hyper.cellVolume).toBeLessThan(1);
    expect(hypo.cellVolume).toBeGreaterThan(1);
  });
  it('plant cell with wall becomes turgid rather than bursting', () => {
    const plant = simulateTransport({
      ...DEFAULT_TRANSPORT,
      mode: 'osmosis',
      tonicity: -1,
      hasCellWall: true,
    });
    const animal = simulateTransport({
      ...DEFAULT_TRANSPORT,
      mode: 'osmosis',
      tonicity: -1,
      hasCellWall: false,
    });
    expect(plant.statusKey).toBe('transport.turgid');
    expect(animal.statusKey).toBe('transport.swell');
  });
  it('facilitated diffusion saturates and uses no ATP', () => {
    const high = simulateTransport({
      ...DEFAULT_TRANSPORT,
      mode: 'facilitated',
      outside: 10,
      inside: 0,
    });
    const mid = simulateTransport({
      ...DEFAULT_TRANSPORT,
      mode: 'facilitated',
      outside: 5,
      inside: 0,
    });
    expect(high.atpUsed).toBe(0);
    expect(high.rate).toBeLessThan(mid.rate * 2);
    expect(high.rate).toBeGreaterThan(mid.rate);
  });
  it('active transport moves against the gradient and stops without ATP', () => {
    const active = simulateTransport({
      ...DEFAULT_TRANSPORT,
      mode: 'active',
      outside: 2,
      inside: 7,
      atp: 100,
    });
    expect(active.direction).toBe(1);
    expect(active.atpUsed).toBeGreaterThan(0);
    const noAtp = simulateTransport({
      ...DEFAULT_TRANSPORT,
      mode: 'active',
      outside: 2,
      inside: 7,
      atp: 0,
    });
    expect(noAtp.rate).toBe(0);
    expect(noAtp.direction).toBe(0);
  });
  it('stepTransport is bounded and deterministic', () => {
    const a = stepTransport({ inside: 2, outside: 6 }, DEFAULT_TRANSPORT, 0.1);
    const b = stepTransport({ inside: 2, outside: 6 }, DEFAULT_TRANSPORT, 0.1);
    expect(a).toEqual(b);
    expect(a.inside).toBeGreaterThan(2);
    expect(a.outside).toBeLessThan(6);
    expect(
      stepTransport({ inside: 10, outside: 0 }, DEFAULT_TRANSPORT, 5).inside,
    ).toBeLessThanOrEqual(10);
  });
});

describe('organelle depth and traffic budget', () => {
  it('ships bilingual sourced expert layers for hero organelles', () => {
    for (const id of ['nucleus', 'mitochondria', 'er', 'golgi', 'lysosome', 'ribosome']) {
      const o = ORGANELLES.find((x) => x.id === id)!;
      expect(o.expert, id).toBeDefined();
      expect(o.expert!.en.length).toBeGreaterThan(30);
      expect(o.expert!.fa.length).toBeGreaterThan(20);
      expect(o.expert!.source.length).toBeGreaterThan(3);
    }
  });
  it('caps organelle traffic particles per quality tier', () => {
    const potato = organelleParticleCount(0.3);
    const high = organelleParticleCount(0.9);
    expect(potato).toBe(2);
    expect(high).toBe(7);
    expect(organelleParticleCount(10)).toBeLessThanOrEqual(12);
  });
});
