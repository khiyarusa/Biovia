import { mulberry32 } from '@/lib/rng';

export interface TraitInfo {
  id: string;
  name: { en: string; fa: string };
  gene: string;
  inheritance: { en: string; fa: string };
  alleles: { symbol: string; name: { en: string; fa: string } }[];
  phenotypes: { genotype: string[]; name: { en: string; fa: string } }[];
  label: 'Verified fact' | 'Simplification' | 'Illustrative';
  source: string;
  note?: { en: string; fa: string };
}

export const TRAITS: TraitInfo[] = [
  {
    id: 'pea-seed',
    gene: 'Seed shape (R/r)',
    name: { en: 'Pea seed shape', fa: 'شکل دانهٔ نخود' },
    inheritance: {
      en: 'One gene, complete dominance: round (R) is dominant over wrinkled (r).',
      fa: 'یک ژن با غالبیت کامل: گرد (R) بر چین‌خورده (r) غالب است.',
    },
    alleles: [
      { symbol: 'R', name: { en: 'round', fa: 'گرد' } },
      { symbol: 'r', name: { en: 'wrinkled', fa: 'چین‌خورده' } },
    ],
    phenotypes: [
      { genotype: ['RR', 'Rr'], name: { en: 'Round seeds', fa: 'دانه‌های گرد' } },
      { genotype: ['rr'], name: { en: 'Wrinkled seeds', fa: 'دانه‌های چین‌خورده' } },
    ],
    label: 'Verified fact',
    source: 'OpenStax Biology 2e — Mendel’s experiments',
  },
  {
    id: 'pea-color',
    gene: 'Seed color (Y/y)',
    name: { en: 'Pea seed color', fa: 'رنگ دانهٔ نخود' },
    inheritance: {
      en: 'One gene, complete dominance: yellow (Y) is dominant over green (y).',
      fa: 'یک ژن با غالبیت کامل: زرد (Y) بر سبز (y) غالب است.',
    },
    alleles: [
      { symbol: 'Y', name: { en: 'yellow', fa: 'زرد' } },
      { symbol: 'y', name: { en: 'green', fa: 'سبز' } },
    ],
    phenotypes: [
      { genotype: ['YY', 'Yy'], name: { en: 'Yellow seeds', fa: 'دانه‌های زرد' } },
      { genotype: ['yy'], name: { en: 'Green seeds', fa: 'دانه‌های سبز' } },
    ],
    label: 'Verified fact',
    source: 'OpenStax Biology 2e — Mendel’s experiments',
  },
  {
    id: 'blood-type',
    gene: 'ABO blood group (I^A, I^B, i)',
    name: { en: 'ABO blood type', fa: 'گروه خونی ABO' },
    inheritance: {
      en: 'Multiple alleles with codominance: I^A and I^B are both expressed; i is recessive.',
      fa: 'چند آللی با هم‌غلبی: I^A و I^B هر دو بیان می‌شوند؛ i مغلوب است.',
    },
    alleles: [
      { symbol: 'IA', name: { en: 'A antigen allele', fa: 'آل A' } },
      { symbol: 'IB', name: { en: 'B antigen allele', fa: 'آل B' } },
      { symbol: 'i', name: { en: 'O (no antigen) allele', fa: 'آل O (بدون آنتی‌ژن)' } },
    ],
    phenotypes: [
      { genotype: ['IAIA', 'IAi'], name: { en: 'Type A', fa: 'گروه A' } },
      { genotype: ['IBIB', 'IBi'], name: { en: 'Type B', fa: 'گروه B' } },
      { genotype: ['IAIB'], name: { en: 'Type AB (codominant)', fa: 'گروه AB (هم‌غالب)' } },
      { genotype: ['ii'], name: { en: 'Type O', fa: 'گروه O' } },
    ],
    label: 'Verified fact',
    source: 'OpenStax Biology 2e — Multiple alleles and codominance',
  },
  {
    id: 'eye-color',
    gene: 'Eye color (simplified H/h)',
    name: { en: 'Eye color (simplified)', fa: 'رنگ چشم (ساده‌شده)' },
    inheritance: {
      en: 'A classroom simplification: one gene with brown (H) dominant over blue (h). Real eye color involves several genes, so this is not a prediction tool.',
      fa: 'ساده‌سازی کلاسی: یک ژن با قهوه‌ای (H) غالب بر آبی (h). رنگ واقعی چشم چندژنی است، پس این ابزار پیش‌بینی نیست.',
    },
    alleles: [
      { symbol: 'H', name: { en: 'brown tendency', fa: 'تمایل قهوه‌ای' } },
      { symbol: 'h', name: { en: 'blue tendency', fa: 'تمایل آبی' } },
    ],
    phenotypes: [
      {
        genotype: ['HH', 'Hh'],
        name: { en: 'Brown eyes (typical in this toy)', fa: 'چشم قهوه‌ای (معمول در این مدل)' },
      },
      {
        genotype: ['hh'],
        name: { en: 'Blue eyes (typical in this toy)', fa: 'چشم آبی (معمول در این مدل)' },
      },
    ],
    label: 'Simplification',
    source: 'OpenStax Biology 2e — Polygenic inheritance (simplified classroom model)',
    note: {
      en: 'Real eye color is polygenic; do not use this toy for real expectations.',
      fa: 'رنگ واقعی چشم چندژنی است؛ از این مدل برای انتظار واقعی استفاده نکن.',
    },
  },
  {
    id: 'color-blindness',
    gene: 'Red-green color blindness (X-linked recessive)',
    name: { en: 'Red-green color blindness', fa: 'کوررنگی قرمز–سبز' },
    inheritance: {
      en: 'X-linked recessive: a typical colour-vision allele X^N is dominant to X^c. Males have one X, so one X^c is enough.',
      fa: 'مغلوب وابسته به X: آلل معمول X^N غالب بر X^c است. مردان یک X دارند، پس یک X^c کافی است.',
    },
    alleles: [
      { symbol: 'XN', name: { en: 'typical colour vision', fa: 'بینایی رنگی معمول' } },
      { symbol: 'Xc', name: { en: 'red-green colour-blind allele', fa: 'آلل کوررنگی قرمز–سبز' } },
      { symbol: 'Y', name: { en: 'Y chromosome', fa: 'کروموزوم Y' } },
    ],
    phenotypes: [
      {
        genotype: ['XNXN', 'XNXc'],
        name: {
          en: 'Female, typical colour vision (carrier if XNXc)',
          fa: 'زن، بینایی معمول (ناقل اگر XNXc)',
        },
      },
      {
        genotype: ['XcXc'],
        name: { en: 'Female, red-green colour blindness', fa: 'زن، کوررنگی قرمز–سبز' },
      },
      { genotype: ['XNY'], name: { en: 'Male, typical colour vision', fa: 'مرد، بینایی معمول' } },
      {
        genotype: ['XcY'],
        name: { en: 'Male, red-green colour blindness', fa: 'مرد، کوررنگی قرمز–سبز' },
      },
    ],
    label: 'Verified fact',
    source: 'OpenStax Biology 2e — Sex-linked inheritance',
    note: {
      en: 'General education only; not a diagnosis or personal risk estimate.',
      fa: 'فقط آموزش عمومی؛ تشخیص یا تخمین خطر شخصی نیست.',
    },
  },
];

export function phenotypeFor(trait: TraitInfo, genotype: string): string {
  const found = trait.phenotypes.find((p) => p.genotype.includes(genotype));
  return found?.name.en ?? genotype;
}

export interface CrossResult {
  parents: [string, string];
  grid: string[][];
  genotypeCounts: Record<string, number>;
  genotypeRatios: { genotype: string; count: number; ratio: string }[];
  phenotypeRatios: { phenotype: string; count: number; ratio: string }[];
  total: number;
}

function splitAlleles(genotype: string): [string, string] {
  // Handles two-char allele symbols (IA, IB) and X-linked combinations like XNXc / XcY.
  const special = ['IA', 'IB', 'XN', 'Xc'];
  for (const a of special) {
    if (genotype.startsWith(a)) return [a, genotype.slice(a.length)];
    if (genotype.endsWith(a)) return [genotype.slice(0, genotype.length - a.length), a];
  }
  return [genotype[0] ?? '', genotype.slice(1)];
}

function sortGenotype(a: string, b: string, traitId: string): string {
  if (traitId === 'blood-type') {
    const order = ['IA', 'IB', 'i'];
    return order.indexOf(a) <= order.indexOf(b) ? a + b : b + a;
  }
  if (traitId === 'color-blindness') {
    if (a === 'Y') return b + a;
    if (b === 'Y') return a + b;
    return ['XN', 'Xc'].indexOf(a) <= ['XN', 'Xc'].indexOf(b) ? a + b : b + a;
  }
  const la = a.toLowerCase();
  const lb = b.toLowerCase();
  if (la !== lb) return la < lb ? a + b : b + a;
  return a <= b ? a + b : b + a;
}

function punnettSingle(traitId: string, p1: [string, string], p2: [string, string]): string[][] {
  return [
    p1.map((a) => sortGenotype(a, p2[0]!, traitId)),
    p1.map((a) => sortGenotype(a, p2[1]!, traitId)),
  ];
}

function ratioText(count: number, total: number): string {
  if (total === 0) return '0';
  const simple = total / count;
  return Number.isInteger(simple) ? `${simple}:1` : `${count}/${total}`;
}

function summarize(
  trait: TraitInfo,
  genotypes: string[],
): Pick<CrossResult, 'genotypeCounts' | 'genotypeRatios' | 'phenotypeRatios' | 'total'> {
  const genotypeCounts: Record<string, number> = {};
  for (const g of genotypes) genotypeCounts[g] = (genotypeCounts[g] ?? 0) + 1;
  const total = genotypes.length;
  const genotypeRatios = Object.entries(genotypeCounts).map(([genotype, count]) => ({
    genotype,
    count,
    ratio: ratioText(count, total),
  }));
  const pheno: Record<string, number> = {};
  for (const g of genotypes) {
    const name = phenotypeFor(trait, g);
    pheno[name] = (pheno[name] ?? 0) + 1;
  }
  const phenotypeRatios = Object.entries(pheno).map(([phenotype, count]) => ({
    phenotype,
    count,
    ratio: ratioText(count, total),
  }));
  return { genotypeCounts, genotypeRatios, phenotypeRatios, total };
}

export function monohybridCross(trait: TraitInfo, parent1: string, parent2: string): CrossResult {
  const p1 = splitAlleles(parent1);
  const p2 = splitAlleles(parent2);
  const grid = punnettSingle(trait.id, p1, p2);
  const flat = grid.flat();
  return { parents: [parent1, parent2], grid, ...summarize(trait, flat) };
}

export function dihybridCross(parent1: string, parent2: string): CrossResult {
  const makeGametes = (genotype: string) => {
    const a = genotype[0] ?? '';
    const b = genotype[1] ?? '';
    const c = genotype[2] ?? '';
    const d = genotype[3] ?? '';
    return [`${a}${c}`, `${a}${d}`, `${b}${c}`, `${b}${d}`];
  };
  const g1 = makeGametes(parent1);
  const g2 = makeGametes(parent2);
  const grid: string[][] = [];
  for (let i = 0; i < 4; i++) {
    const row: string[] = [];
    for (let j = 0; j < 4; j++) {
      const p1s = [g1[i]![0]!, g2[j]![0]!].sort((x, y) => {
        const lx = x.toLowerCase();
        const ly = y.toLowerCase();
        return lx < ly ? -1 : lx > ly ? 1 : x <= y ? -1 : 1;
      });
      const p2s = [g1[i]![1]!, g2[j]![1]!].sort((x, y) => {
        const lx = x.toLowerCase();
        const ly = y.toLowerCase();
        return lx < ly ? -1 : lx > ly ? 1 : x <= y ? -1 : 1;
      });
      row.push(p1s.join('') + p2s.join(''));
    }
    grid.push(row);
  }
  const flat = grid.flat();
  const genotypeCounts: Record<string, number> = {};
  for (const g of flat) genotypeCounts[g] = (genotypeCounts[g] ?? 0) + 1;
  const total = flat.length;
  const genotypeRatios = Object.entries(genotypeCounts).map(([genotype, count]) => ({
    genotype,
    count,
    ratio: ratioText(count, total),
  }));
  const pheno: Record<string, number> = {};
  for (const g of flat) {
    const dom1 = g[0] === g[0]!.toUpperCase() ? g[0]! : '';
    const dom2 = g[2] === g[2]!.toUpperCase() ? g[2]! : '';
    const name = `${dom1 ? g[0]!.toUpperCase() : g[0]!.toLowerCase()}${dom2 ? g[2]!.toUpperCase() : g[2]!.toLowerCase()}`;
    pheno[name] = (pheno[name] ?? 0) + 1;
  }
  const phenotypeRatios = Object.entries(pheno).map(([phenotype, count]) => ({
    phenotype,
    count,
    ratio: ratioText(count, total),
  }));
  return {
    parents: [parent1, parent2],
    grid,
    genotypeCounts,
    genotypeRatios,
    phenotypeRatios,
    total,
  };
}

export interface BreedingResult {
  sampled: string[];
  observed: { phenotype: string; count: number; fraction: number }[];
  expected: { phenotype: string; fraction: number }[];
  chiSquare: number;
  threshold: number;
  surprising: boolean;
}

/** Sample offspring from a cross's expected distribution and compare with chi-square-lite. */
export function breedSample(
  trait: TraitInfo,
  parent1: string,
  parent2: string,
  litterSize: number,
  seed: number,
): BreedingResult {
  const cross = monohybridCross(trait, parent1, parent2);
  const rng = mulberry32(seed);
  const pool = cross.grid.flat();
  const sampled: string[] = [];
  const n = Math.max(1, Math.min(500, Math.round(litterSize)));
  for (let i = 0; i < n; i++) sampled.push(pool[Math.floor(rng() * pool.length)] ?? pool[0]!);
  const obs: Record<string, number> = {};
  for (const g of sampled) {
    const p = phenotypeFor(trait, g);
    obs[p] = (obs[p] ?? 0) + 1;
  }
  const phenotypes = [...new Set(pool.map((g) => phenotypeFor(trait, g)))];
  const observed = phenotypes.map((p) => ({
    phenotype: p,
    count: obs[p] ?? 0,
    fraction: Number(((obs[p] ?? 0) / n).toFixed(3)),
  }));
  const expected = phenotypes.map((p) => ({
    phenotype: p,
    fraction: Number(
      (cross.phenotypeRatios.find((r) => r.phenotype === p)?.count ?? 0) / cross.total,
    ),
  }));
  let chi = 0;
  for (const o of observed) {
    const e = expected.find((e2) => e2.phenotype === o.phenotype)!;
    const expectedCount = e.fraction * n;
    if (expectedCount > 0) chi += (o.count - expectedCount) ** 2 / expectedCount;
  }
  const df = Math.max(0, phenotypes.length - 1);
  const threshold = df === 1 ? 3.84 : df === 2 ? 5.99 : 7.81;
  return {
    sampled,
    observed,
    expected,
    chiSquare: Number(chi.toFixed(2)),
    threshold,
    surprising: chi > threshold,
  };
}

export function splitGenotype(genotype: string): [string, string] {
  return splitAlleles(genotype);
}
