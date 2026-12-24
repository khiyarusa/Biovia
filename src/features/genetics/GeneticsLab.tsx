import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { AmbientLife } from '@/design/AmbientLife';
import { Button, Panel, Slider, Tabs } from '@/design/components';
import {
  childRisk,
  generationsOf,
  inferGenotypes,
  type InheritanceMode,
  type PedigreePerson,
} from '@/sim/pedigree';
import {
  TRAITS,
  breedSample,
  dihybridCross,
  monohybridCross,
  type TraitInfo,
} from '@/sim/genetics';

type GenTab = 'traits' | 'punnett' | 'breeding' | 'pedigree';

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
    <section className="scene-v2 scene-genetics cell-explorer" data-testid="genetics-lab">
      <AmbientLife scene="genetics" />
      <Tabs
        label={t('genetics.tabs')}
        value={tab}
        onChange={(v) => setTab(v)}
        tabs={[
          { id: 'traits', label: t('genetics.tab.traits') },
          { id: 'punnett', label: t('genetics.tab.punnett') },
          { id: 'breeding', label: t('genetics.tab.breeding') },
          { id: 'pedigree', label: t('genetics.tab.pedigree') },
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
      {tab === 'pedigree' && <PedigreePanel />}
    </section>
  );
}

function PedigreePanel() {
  const { t, locale } = useI18n();
  const [people, setPeople] = useState<PedigreePerson[]>(() => [
    {
      id: 'p1',
      name: { en: 'Mina', fa: 'مینا' },
      sex: 'female',
      parents: [null, null],
      affected: false,
    },
    {
      id: 'p2',
      name: { en: 'Reza', fa: 'رضا' },
      sex: 'male',
      parents: [null, null],
      affected: false,
    },
    {
      id: 'p3',
      name: { en: 'Sara', fa: 'سارا' },
      sex: 'female',
      parents: ['p2', 'p1'],
      affected: true,
    },
  ]);
  const [selectedId, setSelectedId] = useState('p3');
  const [motherId, setMotherId] = useState('p1');
  const [fatherId, setFatherId] = useState('p2');
  const [mode, setMode] = useState<InheritanceMode>('recessive');
  const inferred = inferGenotypes(people, mode);
  const gens = generationsOf(people);
  const selected = people.find((p) => p.id === selectedId) ?? people[0]!;
  const mother =
    people.find((p) => p.id === motherId && p.sex === 'female') ??
    people.find((p) => p.sex === 'female');
  const father =
    people.find((p) => p.id === fatherId && p.sex === 'male') ??
    people.find((p) => p.sex === 'male');
  const risk =
    mother && father
      ? childRisk(inferred[mother.id]?.[0] ?? 'Aa', inferred[father.id]?.[0] ?? 'Aa', mode)
      : 0;

  const addChild = () => {
    if (!mother || !father) return;
    const id = `p${people.length + 1}`;
    const name = { en: `Child ${people.length - 1}`, fa: `فرزند ${people.length - 1}` };
    setPeople([
      ...people,
      { id, name, sex: 'female', parents: [father.id, mother.id], affected: false },
    ]);
    setSelectedId(id);
  };
  const addParents = () => {
    if (!selected) return;
    const mId = `p${people.length + 1}`;
    const fId = `p${people.length + 2}`;
    const m: PedigreePerson = {
      id: mId,
      name: { en: 'New parent', fa: 'والد جدید' },
      sex: 'female',
      parents: [null, null],
      affected: false,
    };
    const f: PedigreePerson = {
      id: fId,
      name: { en: 'New parent', fa: 'والد جدید' },
      sex: 'male',
      parents: [null, null],
      affected: false,
    };
    setPeople([
      ...people,
      m,
      f,
      ...people.map((p) =>
        p.id === selected.id ? { ...p, parents: [fId, mId] as [string | null, string | null] } : p,
      ),
    ]);
  };
  const toggleAffected = () =>
    setPeople(people.map((p) => (p.id === selectedId ? { ...p, affected: !p.affected } : p)));
  const reset = () => {
    setPeople([
      {
        id: 'p1',
        name: { en: 'Mina', fa: 'مینا' },
        sex: 'female',
        parents: [null, null],
        affected: false,
      },
      {
        id: 'p2',
        name: { en: 'Reza', fa: 'رضا' },
        sex: 'male',
        parents: [null, null],
        affected: false,
      },
      {
        id: 'p3',
        name: { en: 'Sara', fa: 'سارا' },
        sex: 'female',
        parents: ['p2', 'p1'],
        affected: true,
      },
    ]);
    setSelectedId('p3');
    setMotherId('p1');
    setFatherId('p2');
  };
  const genList = [...new Set(Object.values(gens))].sort((a, b) => a - b);

  return (
    <Panel title={t('pedigree.title')}>
      <p>{t('pedigree.hint')}</p>
      <div className="row">
        <label>
          {t('pedigree.mode')}
          <select
            aria-label={t('pedigree.mode')}
            value={mode}
            onChange={(e) => setMode(e.target.value as InheritanceMode)}
          >
            <option value="recessive">{t('pedigree.recessive')}</option>
            <option value="dominant">{t('pedigree.dominant')}</option>
          </select>
        </label>
        <label>
          {t('pedigree.mother')}
          <select
            aria-label={t('pedigree.mother')}
            value={mother?.id ?? ''}
            onChange={(e) => setMotherId(e.target.value)}
          >
            {people
              .filter((p) => p.sex === 'female')
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name[locale]}
                </option>
              ))}
          </select>
        </label>
        <label>
          {t('pedigree.father')}
          <select
            aria-label={t('pedigree.father')}
            value={father?.id ?? ''}
            onChange={(e) => setFatherId(e.target.value)}
          >
            {people
              .filter((p) => p.sex === 'male')
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name[locale]}
                </option>
              ))}
          </select>
        </label>
        <Button variant="primary" onClick={addChild}>
          {t('pedigree.addChild')}
        </Button>
        <Button onClick={addParents}>{t('pedigree.addParents')}</Button>
        <Button onClick={toggleAffected}>
          {selected.affected ? t('pedigree.markUnaffected') : t('pedigree.markAffected')}
        </Button>
        <Button onClick={reset}>{t('pedigree.reset')}</Button>
      </div>
      <svg
        viewBox="0 0 640 240"
        role="img"
        aria-label={t('pedigree.chart')}
        style={{
          inlineSize: '100%',
          maxBlockSize: '16rem',
          marginBlock: '0.5rem',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
        data-testid="pedigree-svg"
      >
        {people
          .filter((p) => p.parents[0] && p.parents[1])
          .map((p) => {
            const fatherP = people.find((x) => x.id === p.parents[0]);
            const motherP = people.find((x) => x.id === p.parents[1]);
            if (!fatherP || !motherP) return null;
            const rowOf = (gen: number) =>
              [...new Set(Object.values(gens))].sort((a, b) => a - b).indexOf(gen);
            const pos = (person: PedigreePerson) => {
              const row = rowOf(gens[person.id] ?? 0);
              const siblings = people.filter((x) => (gens[x.id] ?? 0) === (gens[person.id] ?? 0));
              const idx = siblings.findIndex((x) => x.id === person.id);
              return {
                x: 80 + (idx * 480) / Math.max(1, siblings.length - 1 || 1),
                y: 40 + row * 90,
              };
            };
            const fp = pos(fatherP);
            const mp = pos(motherP);
            const cp = pos(p);
            return (
              <polyline
                key={p.id}
                points={`${fp.x},${fp.y + 22} ${(fp.x + mp.x) / 2},${fp.y + 38} ${(fp.x + mp.x) / 2},${cp.y - 16} ${cp.x},${cp.y - 16} ${cp.x},${cp.y - 16}`}
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="2"
              />
            );
          })}
        {people.map((p) => {
          const row = [...new Set(Object.values(gens))]
            .sort((a, b) => a - b)
            .indexOf(gens[p.id] ?? 0);
          const siblings = people.filter((x) => (gens[x.id] ?? 0) === (gens[p.id] ?? 0));
          const idx = siblings.findIndex((x) => x.id === p.id);
          const x = 80 + (idx * 480) / Math.max(1, siblings.length - 1 || 1);
          const y = 40 + row * 90;
          return (
            <g
              key={p.id}
              role="button"
              tabIndex={0}
              aria-label={`${p.name[locale]}${p.affected ? ' ' + t('pedigree.affected') : ''}`}
              onClick={() => setSelectedId(p.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setSelectedId(p.id);
              }}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x - 42}
                y={y - 22}
                width="84"
                height="44"
                rx="10"
                fill={p.affected ? '#7f1d1d' : p.sex === 'female' ? '#fde2ef' : '#dbeafe'}
                stroke={selectedId === p.id ? 'var(--color-primary)' : 'var(--color-border)'}
                strokeWidth={selectedId === p.id ? 4 : 2}
              />
              <text
                x={x}
                y={y - 2}
                textAnchor="middle"
                fontSize="11"
                fill={p.affected ? '#fff' : 'var(--color-text)'}
                fontWeight="700"
              >
                {p.name[locale]}
              </text>
              <text
                x={x}
                y={y + 13}
                textAnchor="middle"
                fontSize="10"
                fill={p.affected ? '#fff' : 'var(--color-text)'}
              >
                {(inferred[p.id] ?? []).join(' / ') || '?'}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="row" data-testid="pedigree-inference">
        {people.map((p) => (
          <span key={p.id} className="badge">
            {p.name[locale]}: {(inferred[p.id] ?? []).join(' / ')}
          </span>
        ))}
      </div>
      <div className="state-card" style={{ marginBlockStart: '0.5rem' }} data-testid="family-risk">
        <strong>{t('pedigree.riskTitle')}</strong>
        <p style={{ marginBlock: '0.25rem' }}>
          {t('pedigree.riskText', { percent: Math.round(risk * 100) })}
        </p>
        <p className="badge">{t('honesty.notMedical')}</p>
        <p style={{ fontSize: 'var(--text-small)' }}>{t('pedigree.disclaimer')}</p>
      </div>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('genetics.generationCount', { count: genList.length })}
      </p>
    </Panel>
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
