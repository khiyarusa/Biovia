/**
 * Hand-authored molecular scale facts with ranges and [Estimate] labels.
 * No inflating: approximate values are ranges, never bare exact claims.
 */
export type MolecularLabel = 'Verified fact' | 'Simplification' | 'Estimate';
export type MolecularScale = 'cell' | 'organelle' | 'dna' | 'protein';

export interface MolecularFact {
  id: string;
  scale: MolecularScale;
  statement: { en: string; fa: string };
  range?: { min: number; max: number; unit: string };
  label: MolecularLabel;
  source: string;
}

const ALBERTS = 'Alberts et al., Molecular Biology of the Cell (NCBI Bookshelf)';
const NHGRI = 'NIH National Human Genome Research Institute (genome.gov)';

export const MOLECULAR_FACTS: MolecularFact[] = [
  {
    id: 'dna-width',
    scale: 'dna',
    statement: {
      en: 'A DNA double helix is about 2 nanometres wide.',
      fa: 'پهنای مارپیچ دوگانهٔ DNA حدود ۲ نانومتر است.',
    },
    range: { min: 1.8, max: 2.2, unit: 'nm' },
    label: 'Estimate',
    source: ALBERTS,
  },
  {
    id: 'human-genome',
    scale: 'dna',
    statement: {
      en: 'A human haploid genome is roughly 3.0 to 3.2 billion base pairs long.',
      fa: 'ژنوم هاپلوئید انسان حدود ۳٫۰ تا ۳٫۲ میلیارد جفت‌باز طول دارد.',
    },
    range: { min: 3.0, max: 3.2, unit: 'billion bp' },
    label: 'Estimate',
    source: NHGRI,
  },
  {
    id: 'mrna-copy',
    scale: 'dna',
    statement: {
      en: 'Transcription copies only one DNA strand (the template) into a complementary RNA message.',
      fa: 'رونویسی فقط یک رشتهٔ DNA (رشتهٔ الگو) را به پیام RNA مکمل رونویسی می‌کند.',
    },
    label: 'Verified fact',
    source: ALBERTS,
  },
  {
    id: 'ribosome-size',
    scale: 'organelle',
    statement: {
      en: 'Ribosomes are roughly 20 to 30 nanometres across; bacterial and eukaryotic ribosomes differ in size.',
      fa: 'اندازهٔ ریبوزوم‌ها حدود ۲۰ تا ۳۰ نانومتر است؛ ریبوزوم باکتریایی و یوکاریوتی اندازهٔ متفاوتی دارند.',
    },
    range: { min: 20, max: 30, unit: 'nm' },
    label: 'Estimate',
    source: ALBERTS,
  },
  {
    id: 'mito-length',
    scale: 'organelle',
    statement: {
      en: 'Mitochondria are often about 0.5 to 2 micrometres long, though their shape varies between cells.',
      fa: 'میتوکندری‌ها اغلب حدود ۰٫۵ تا ۲ میکرومتر طول دارند، هرچند شکل آن‌ها در سلول‌های مختلف متفاوت است.',
    },
    range: { min: 0.5, max: 2, unit: 'µm' },
    label: 'Estimate',
    source: ALBERTS,
  },
  {
    id: 'standard-amino-acids',
    scale: 'protein',
    statement: {
      en: 'Proteins are built from 20 standard amino acids, joined in a chain by peptide bonds.',
      fa: 'پروتئین‌ها از ۲۰ آمینواسید استاندارد ساخته می‌شوند که با پیوند پپتیدی به زنجیره وصل می‌شوند.',
    },
    label: 'Verified fact',
    source: ALBERTS,
  },
];

export function validateMolecularFacts(raw: unknown): MolecularFact[] {
  const items = raw as MolecularFact[];
  if (!Array.isArray(items) || items.length < 5) throw new Error('Expected molecular facts');
  const ids = new Set<string>();
  for (const f of items) {
    if (ids.has(f.id)) throw new Error(`Duplicate molecular fact ${f.id}`);
    ids.add(f.id);
    if (!f.statement.en || !f.statement.fa) throw new Error(`Fact ${f.id} needs fa/en`);
    if (!f.source || f.source.length < 3) throw new Error(`Fact ${f.id} needs a source`);
    if (f.range && f.range.max < f.range.min) throw new Error(`Fact ${f.id} has inverted range`);
    if (f.range && f.label !== 'Estimate')
      throw new Error(`Fact ${f.id} has a range but is not labelled Estimate`);
  }
  return items;
}
