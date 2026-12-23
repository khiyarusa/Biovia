import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider, Tabs } from '@/design/components';
import {
  TRAITS,
  breedSample,
  dihybridCross,
  monohybridCross,
  type TraitInfo,
} from '@/sim/genetics';

type GenTab = 'traits' | 'punnett' | 'breeding';

function genotypesFor(trait: TraitInfo): string[] {
  if (trait.id === 'blood-type') return ['IAIA', 'IAi', 'IBIB', 'IBi', 'IAIB', 'ii'];
  if (trait.id === 'color-blindness') return ['XNXN', 'XNXc', 'XcXc', 'XNY', 'XcY'];
  const a = trait.alleles[0]!.symbol;
  const b = trait.alleles[1]!.symbol;
  return [`${a}${a}`, `${a}${b}`, `${b}${b}`];
}

const labelKey = (label: string) =>
  ({ 'Verified fact': 'verified', Simplification: 'simplification', Illustrative: 'illustrative' })[
    label
  ] ?? 'verified';

export function GeneticsLab() {
  const { t, locale } = useI18n();
  const [tab, setTab] = useState<GenTab>('traits');
  const [traitId, setTraitId] = useState(TRAITS[0]!.id);
  const trait = TRAITS.find((tr) => tr.id === traitId) ?? TRAITS[0]!;
  const genos = useMemo(() => genotypesFor(trait), [trait]);
  const [p1, setP1] = useState('Rr');
  const [p2, setP2] = useState('Rr');
  const [diP1, setDiP1] = useState('AaBb');
  const [diP2, setDiP2] = useState('AaBb');
  const [litter, setLitter] = useState(24);
  const [seed, setSeed] = useState(11);
  const selectedP1 = genos.includes(p1) ? p1 : genos[Math.min(1, genos.length - 1)]!;
  const selectedP2 = genos.includes(p2) ? p2 : genos[Math.min(1, genos.length - 1)]!;
  const mono = monohybridCross(trait, selectedP1, selectedP2);
  const di = dihybridCross(diP1, diP2);
  const breeding = breedSample(trait, selectedP1, selectedP2, litter, seed);

  const chooseTrait = (id: string) => {
    setTraitId(id);
    const next = TRAITS.find((tr) => tr.id === id) ?? TRAITS[0]!;
    const list = genotypesFor(next);
    setP1(list[1] ?? list[0]!);
    setP2(list[1] ?? list[0]!);
    setTab('punnett');
  };

  return (
    <section className="cell-explorer" data-testid="genetics-lab">
      <Tabs
        label={t('genetics.tabs')}
        value={tab}
        onChange={(v) => setTab(v)}
        tabs={[
          { id: 'traits', label: t('genetics.tab.traits') },
          { id: 'punnett', label: t('genetics.tab.punnett') },
          { id: 'breeding', label: t('genetics.tab.breeding') },
        ]}
      />
      {tab === 'traits' && (
        <Panel title={t('genetics.traits.title')}>
          <p>{t('genetics.traits.hint')}</p>
          <div className="kit-grid">
            {TRAITS.map((tr) => (
              <article key={tr.id} className="panel" data-testid={`trait-${tr.id}`}>
                <h3 style={{ marginBlockEnd: '0.25rem' }}>{tr.name[locale]}</h3>
                <p style={{ fontSize: 'var(--text-small)', fontStyle: 'italic' }}>{tr.gene}</p>
                <p>{tr.inheritance[locale]}</p>
                <p className="badge">
                  {t(`honesty.${labelKey(tr.label)}` as Parameters<typeof t>[0])}
                </p>
                {tr.note && (
                  <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
                    {tr.note[locale]}
                  </p>
                )}
                <Button onClick={() => chooseTrait(tr.id)}>{t('genetics.traits.use')}</Button>
              </article>
            ))}
          </div>
        </Panel>
      )}
      {tab === 'punnett' && (
        <div className="stack">
          <Panel title={t('genetics.punnett.monoTitle')}>
            <div className="row">
              <label>
                {t('genetics.trait')}
                <select
                  aria-label={t('genetics.trait')}
                  value={traitId}
                  onChange={(e) => chooseTrait(e.target.value)}
                >
                  {TRAITS.map((tr) => (
                    <option key={tr.id} value={tr.id}>
                      {tr.name[locale]}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t('genetics.parent1')}
                <select
                  aria-label={t('genetics.parent1')}
                  value={selectedP1}
                  onChange={(e) => setP1(e.target.value)}
                >
                  {genos.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t('genetics.parent2')}
                <select
                  aria-label={t('genetics.parent2')}
                  value={selectedP2}
                  onChange={(e) => setP2(e.target.value)}
                >
                  {genos.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <PunnettTable grid={mono.grid} />
            <div className="row" data-testid="mono-ratios">
              {mono.phenotypeRatios.map((r) => {
                const label =
                  trait.phenotypes.find((ph) => ph.name.en === r.phenotype)?.name[locale] ??
                  r.phenotype;
                return (
                  <span key={r.phenotype} className="badge">
                    {label}: {r.count}/{mono.total} ({r.ratio})
                  </span>
                );
              })}
            </div>
            <p style={{ fontSize: 'var(--text-small)' }}>{t('genetics.punnett.explain')}</p>
            <details>
              <summary>{t('genetics.punnett.genotypes')}</summary>
              <div className="row">
                {mono.genotypeRatios.map((g) => (
                  <span key={g.genotype} className="badge">
                    {g.genotype}: {g.count}/{mono.total}
                  </span>
                ))}
              </div>
            </details>
          </Panel>
          <Panel title={t('genetics.punnett.diTitle')}>
            <div className="row">
              <label>
                {t('genetics.parent1')}
                <select
                  aria-label={`${t('genetics.parent1')} dihybrid`}
                  value={diP1}
                  onChange={(e) => setDiP1(e.target.value)}
                >
                  {['AaBb', 'AaBB', 'AABb', 'AABB', 'aabb'].map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t('genetics.parent2')}
                <select
                  aria-label={`${t('genetics.parent2')} dihybrid`}
                  value={diP2}
                  onChange={(e) => setDiP2(e.target.value)}
                >
                  {['AaBb', 'AaBB', 'AABb', 'AABB', 'aabb'].map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <PunnettTable grid={di.grid} compact />
            <div className="row" data-testid="di-ratios">
              {di.phenotypeRatios.map((r) => (
                <span key={r.phenotype} className="badge">
                  {r.phenotype}: {r.count}/{di.total}
                </span>
              ))}
            </div>
            <p style={{ fontSize: 'var(--text-small)' }}>{t('genetics.punnett.diExplain')}</p>
          </Panel>
        </div>
      )}
      {tab === 'breeding' && (
        <Panel title={t('genetics.breeding.title')}>
          <p>{t('genetics.breeding.hint')}</p>
          <div className="row">
            <label>
              {t('genetics.trait')}
              <select
                aria-label={t('genetics.trait')}
                value={traitId}
                onChange={(e) => chooseTrait(e.target.value)}
              >
                {TRAITS.map((tr) => (
                  <option key={tr.id} value={tr.id}>
                    {tr.name[locale]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('genetics.parent1')}
              <select
                aria-label={t('genetics.parent1')}
                value={selectedP1}
                onChange={(e) => setP1(e.target.value)}
              >
                {genos.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('genetics.parent2')}
              <select
                aria-label={t('genetics.parent2')}
                value={selectedP2}
                onChange={(e) => setP2(e.target.value)}
              >
                {genos.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <Slider
            label={t('genetics.breeding.litter')}
            value={litter}
            min={1}
            max={120}
            onChange={setLitter}
          />
          <Slider
            label={t('genetics.breeding.seed')}
            value={seed}
            min={1}
            max={99}
            onChange={setSeed}
          />
          <div className="row">
            <Button variant="primary" onClick={() => setSeed((s) => (s % 99) + 1)}>
              {t('genetics.breeding.newSample')}
            </Button>
          </div>
          <div className="stack" data-testid="breeding-result" aria-live="polite">
            {breeding.observed.map((o) => {
              const exp = breeding.expected.find((e) => e.phenotype === o.phenotype);
              return (
                <div key={o.phenotype} className="row">
                  <span className="badge">{o.phenotype}</span>
                  <span>
                    {t('genetics.breeding.observed')}: {o.count}/{litter} (
                    {Math.round(o.fraction * 100)}%)
                  </span>
                  <span>
                    {t('genetics.breeding.expected')}: {Math.round((exp?.fraction ?? 0) * 100)}%
                  </span>
                </div>
              );
            })}
            <p className="badge" data-testid="chi-result">
              χ² = {breeding.chiSquare} ({t('genetics.breeding.threshold')} {breeding.threshold}) —{' '}
              {breeding.surprising
                ? t('genetics.breeding.surprising')
                : t('genetics.breeding.typical')}
            </p>
            <p style={{ fontSize: 'var(--text-small)' }}>{t('genetics.breeding.chiHint')}</p>
          </div>
        </Panel>
      )}
    </section>
  );
}

function PunnettTable({ grid, compact = false }: { grid: string[][]; compact?: boolean }) {
  return (
    <table
      className="compare-table punnett-table"
      style={{ maxInlineSize: compact ? '32rem' : '24rem', marginBlock: '0.5rem' }}
      data-testid="punnett-grid"
    >
      <tbody>
        {grid.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
