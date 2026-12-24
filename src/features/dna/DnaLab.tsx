import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { MOLECULAR_FACTS } from '@/content/molecular';
import { useSettings } from '@/features/settings/useSettings';
import { Button, Panel, Slider, Tabs, Toggle } from '@/design/components';
import {
  CODON_KEYS,
  classifyMutation,
  foldChain,
  type MutationType,
  INTRON_RANGE,
  codonToAminoAcid,
  complementStrand,
  cycleBase,
  makeDefaultDna,
  setCodingBase,
  setTemplateBase,
  transcribe,
  translate,
  type DnaBase,
} from '@/sim/dna';

type DnaTab = 'build' | 'transcribe' | 'translate' | 'mutate' | 'fold';

const BASE_COLORS: Record<string, string> = {
  A: '#ef4444',
  T: '#3b82f6',
  U: '#3b82f6',
  C: '#22c55e',
  G: '#f59e0b',
};

export function DnaLab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const [tab, setTab] = useState<DnaTab>('build');
  const [dna, setDna] = useState<DnaBase[]>(() => makeDefaultDna());
  const [template, setTemplate] = useState<DnaBase[]>(() => complementStrand(makeDefaultDna()));
  const [autoFill, setAutoFill] = useState(true);
  const [pairError, setPairError] = useState<string | null>(null);
  const [splice, setSplice] = useState(true);
  const [txIndex, setTxIndex] = useState(0);
  const [txRunning, setTxRunning] = useState(false);

  const mrna = useMemo(() => transcribe(dna, splice), [dna, splice]);

  useEffect(() => {
    if (!txRunning) return;
    const total = splice ? dna.length - (INTRON_RANGE[1] - INTRON_RANGE[0]) : dna.length;
    if (txIndex >= total) {
      setTxRunning(false);
      return;
    }
    const id = window.setTimeout(() => setTxIndex((i) => i + 1), 110);
    return () => window.clearTimeout(id);
  }, [txRunning, txIndex, dna.length, splice]);

  const changeCoding = (index: number) => {
    if (!autoFill) {
      setPairError(t('dna.pairLocked'));
      return;
    }
    setPairError(null);
    const next = setCodingBase(dna, index, cycleBase(dna[index] as DnaBase));
    setDna(next);
    setTemplate(complementStrand(next));
    setTxIndex(0);
    setTxRunning(false);
  };

  const changeTemplate = (index: number) => {
    if (autoFill) return;
    const current = template[index] as DnaBase;
    const nextBase = cycleBase(current);
    const res = setTemplateBase(dna, template, index, nextBase);
    setPairError(res.error);
    if (!res.error) {
      setTemplate(res.template);
      setTxIndex(0);
      setTxRunning(false);
    }
  };

  const resetDna = () => {
    const fresh = makeDefaultDna();
    setDna(fresh);
    setTemplate(complementStrand(fresh));
    setPairError(null);
    setSplice(true);
    setTxIndex(0);
    setTxRunning(false);
  };

  const startTranscription = () => {
    if (settings.reduceMotion) {
      const total = splice ? dna.length - (INTRON_RANGE[1] - INTRON_RANGE[0]) : dna.length;
      setTxIndex(total);
      setTxRunning(false);
      return;
    }
    setTxIndex(0);
    setTxRunning(true);
  };

  return (
    <section className="cell-explorer" data-testid="dna-lab">
      <Tabs
        label={t('dna.tabs')}
        value={tab}
        onChange={(next) => setTab(next)}
        tabs={[
          { id: 'build', label: t('dna.tab.build') },
          { id: 'transcribe', label: t('dna.tab.transcribe') },
          { id: 'translate', label: t('dna.tab.translate') },
          { id: 'mutate', label: t('dna.tab.mutate') },
          { id: 'fold', label: t('dna.tab.fold') },
        ]}
      />

      {tab === 'build' && (
        <Panel title={t('dna.builder.title')}>
          <p>{t('dna.builder.hint')}</p>
          <details
            style={{ marginBlock: '0.5rem', fontSize: 'var(--text-small)' }}
            data-testid="molecular-facts"
          >
            <summary>{t('molecular.title')}</summary>
            <ul>
              {MOLECULAR_FACTS.filter((f) => f.scale === 'dna' || f.scale === 'protein').map(
                (f) => (
                  <li key={f.id}>
                    {f.statement[locale]}{' '}
                    <span className="badge">
                      {t(
                        `honesty.${f.label === 'Verified fact' ? 'verified' : f.label === 'Estimate' ? 'estimate' : 'simplification'}` as Parameters<
                          typeof t
                        >[0],
                      )}
                    </span>
                  </li>
                ),
              )}
            </ul>
          </details>
          <Toggle
            label={t('dna.autofill')}
            checked={autoFill}
            onChange={(v) => {
              setAutoFill(v);
              setPairError(null);
              if (v) setTemplate(complementStrand(dna));
            }}
          />
          <svg
            viewBox="0 0 640 120"
            role="img"
            aria-label={t('dna.helixLabel')}
            style={{ inlineSize: '100%', maxBlockSize: '9rem' }}
          >
            <path
              className="dna-helix"
              d="M20 30 Q160 95 320 45 T620 35"
              fill="none"
              stroke="#2563eb"
              strokeWidth="5"
            />
            <path
              className="dna-helix"
              style={{ animationDelay: '0.9s' }}
              d="M20 85 Q160 20 320 70 T620 85"
              fill="none"
              stroke="#db2777"
              strokeWidth="5"
            />
            <ellipse
              cx="320"
              cy="57"
              rx="26"
              ry="48"
              fill="#a5b4fc"
              opacity="0.12"
              className="dna-bubble"
            />
            {dna.map((b, i) => {
              const x = 28 + (i * 584) / Math.max(1, dna.length - 1);
              const t1 = template[i] ?? '?';
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={34}
                    x2={x}
                    y2={84}
                    stroke="#94a3b8"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <rect x={x - 12} y={20} width="24" height="22" rx="6" fill={BASE_COLORS[b]} />
                  <text x={x} y={36} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">
                    {b}
                  </text>
                  <rect x={x - 12} y={74} width="24" height="22" rx="6" fill={BASE_COLORS[t1]} />
                  <text x={x} y={90} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">
                    {t1}
                  </text>
                </g>
              );
            })}
          </svg>
          <div
            className="row"
            role="group"
            aria-label={t('dna.legend')}
            style={{ fontSize: 'var(--text-small)' }}
          >
            <span className="badge">{t('dna.centralDogma')}</span>
            {(['A', 'T', 'C', 'G'] as const).map((b) => (
              <span key={b} className="badge" style={{ borderColor: BASE_COLORS[b] }}>
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    inlineSize: '0.65rem',
                    blockSize: '0.65rem',
                    borderRadius: '50%',
                    background: BASE_COLORS[b],
                    marginInlineEnd: '0.3rem',
                  }}
                />
                {b}
              </span>
            ))}
          </div>
          <div className="dna-strands">
            <div className="row" role="group" aria-label={t('dna.codingStrand')}>
              <strong>{t('dna.codingStrand')} 5′→3′</strong>
              {dna.map((b, i) => (
                <button
                  key={i}
                  type="button"
                  className="base-btn"
                  style={{ background: BASE_COLORS[b] }}
                  onClick={() => changeCoding(i)}
                  aria-label={`${t('dna.base')} ${i + 1}: ${b}`}
                  disabled={!autoFill}
                >
                  {b}
                </button>
              ))}
            </div>
            <div className="row" role="group" aria-label={t('dna.templateStrand')}>
              <strong>{t('dna.templateStrand')} 3′→5′</strong>
              {template.map((b, i) => (
                <button
                  key={i}
                  type="button"
                  className="base-btn"
                  style={{ background: BASE_COLORS[b] }}
                  onClick={() => changeTemplate(i)}
                  aria-label={`${t('dna.base')} ${i + 1}: ${b}`}
                  disabled={autoFill}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
          {pairError && (
            <p className="banner" role="alert">
              {pairError}
            </p>
          )}
          <div className="row" style={{ marginBlockStart: '0.5rem' }}>
            <span className="badge">{t('dna.pairsRule')}</span>
            <Button onClick={resetDna}>{t('dna.reset')}</Button>
            <Button
              variant="primary"
              onClick={() => {
                setTab('transcribe');
                setTxIndex(0);
              }}
            >
              {t('dna.goTranscribe')}
            </Button>
          </div>
        </Panel>
      )}

      {tab === 'transcribe' && (
        <Panel title={t('dna.transcribe.title')}>
          <Toggle
            label={t('dna.splice')}
            checked={splice}
            onChange={(v) => {
              setSplice(v);
              setTxIndex(0);
              setTxRunning(false);
            }}
          />
          <p>{t('dna.transcribe.hint')}</p>
          <svg
            viewBox="0 0 640 110"
            role="img"
            aria-label={t('dna.transcribe.visual')}
            style={{ inlineSize: '100%', maxBlockSize: '8rem' }}
          >
            <line x1="20" y1="55" x2="620" y2="55" stroke="#94a3b8" strokeWidth="4" />
            {(() => {
              const source = splice
                ? dna.filter((_, i) => i < INTRON_RANGE[0] || i >= INTRON_RANGE[1])
                : dna;
              return source.map((b, i) => {
                const x = 30 + (i * 580) / Math.max(1, source.length - 1);
                return (
                  <g key={i}>
                    <rect
                      x={x - 10}
                      y={42}
                      width="20"
                      height="26"
                      rx="5"
                      fill={BASE_COLORS[b]}
                      opacity="0.9"
                    />
                    <text x={x} y={60} textAnchor="middle" fontSize="12" fill="#fff">
                      {b}
                    </text>
                    {i < txIndex && (
                      <text x={x} y={95} textAnchor="middle" fontSize="11" fill="var(--color-text)">
                        {b === 'T' ? 'U' : b}
                      </text>
                    )}
                  </g>
                );
              });
            })()}
            {txRunning &&
              (() => {
                const px =
                  30 +
                  (Math.min(txIndex, splice ? dna.length - 3 : dna.length - 1) * 580) /
                    Math.max(1, (splice ? dna.length - 3 : dna.length) - 1);
                return (
                  <g className="dna-bubble">
                    <ellipse cx={px} cy="55" rx="46" ry="30" fill="#99f6e4" opacity="0.35" />
                    <path
                      d={`M${px - 40} 55 Q${px - 20} 28 ${px} 34 T${px + 40} 55`}
                      fill="none"
                      stroke="#0d9488"
                      strokeWidth="3"
                    />
                    <path
                      d={`M${px - 40} 55 Q${px - 20} 82 ${px} 78 T${px + 40} 55`}
                      fill="none"
                      stroke="#0f766e"
                      strokeWidth="3"
                      strokeDasharray="5 4"
                    />
                    <circle cx={px} cy="34" r="15" fill="#0d9488" opacity="0.9">
                      <title>{t('dna.polymerase')}</title>
                    </circle>
                    <path
                      d={`M${px + 14} 52 q10 8 0 16`}
                      stroke="#f59e0b"
                      strokeWidth="3"
                      fill="none"
                      className="dna-mrna-strand"
                    />
                  </g>
                );
              })()}
          </svg>
          {!splice && (
            <p className="badge">
              {t('dna.intronNote', { from: INTRON_RANGE[0] + 1, to: INTRON_RANGE[1] })}
            </p>
          )}
          <div className="row" style={{ marginBlock: '0.5rem' }}>
            <Button variant="primary" onClick={startTranscription} disabled={txRunning}>
              {t('dna.transcribe.run')}
            </Button>
            <span className="badge" data-testid="mrna-seq">
              {t('dna.mrna')}: {mrna.slice(0, txRunning ? txIndex : mrna.length).join('')}
            </span>
          </div>
          <p>{splice ? t('dna.transcribe.splicedNote') : t('dna.transcribe.unsplicedNote')}</p>
        </Panel>
      )}

      {tab === 'translate' && <TranslationPanel mrna={mrna.join('')} splice={splice} />}
      {tab === 'mutate' && (
        <>
          <MutationPanel
            dna={dna}
            onApply={(next) => {
              setDna(next);
              setTemplate(complementStrand(next));
              setTxIndex(0);
              setTxRunning(false);
            }}
          />
        </>
      )}
      {tab === 'fold' && <ProteinFoldPanel />}
    </section>
  );
}

function TranslationPanel({ mrna, splice }: { mrna: string; splice: boolean }) {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const [base1, setBase1] = useState<'U' | 'A' | 'C' | 'G'>('A');
  const [base2, setBase2] = useState<'U' | 'A' | 'C' | 'G'>('U');
  const [base3, setBase3] = useState<'U' | 'A' | 'C' | 'G'>('G');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const rna = useMemo(() => mrna.split('') as Parameters<typeof translate>[0], [mrna]);
  const result = useMemo(() => translate(rna), [rna]);
  const codon = `${base1}${base2}${base3}`;
  const aa = codonToAminoAcid(codon);
  const anticodon = codon.replace(/./g, (b) => ({ A: 'U', U: 'A', C: 'G', G: 'C' })[b] ?? b);

  useEffect(() => {
    if (!playing) return;
    if (step >= result.codons.length) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 420);
    return () => window.clearTimeout(id);
  }, [playing, step, result.codons.length]);

  const play = () => {
    if (settings.reduceMotion) {
      setStep(result.codons.length);
      setPlaying(false);
      return;
    }
    setStep(0);
    setPlaying(true);
  };

  const shownAas = result.aminoAcids.slice(0, step);
  const currentCodonIndex = Math.max(0, Math.min(step - 1, result.codons.length - 1));

  return (
    <div className="stack" style={{ marginBlockStart: '0.75rem' }}>
      <Panel title={t('dna.translate.title')}>
        <p>{t('dna.translate.hint', { mode: splice ? t('dna.spliced') : t('dna.unspliced') })}</p>
        <div className="row">
          <Button variant="primary" onClick={play} disabled={playing}>
            {t('dna.translate.play')}
          </Button>
          <Button
            onClick={() => {
              setStep(result.codons.length);
              setPlaying(false);
            }}
          >
            {t('dna.translate.showAll')}
          </Button>
          <span className="badge">
            {t('dna.translate.count', { count: result.aminoAcids.length })}
          </span>
        </div>
        <svg
          viewBox="0 0 640 150"
          role="img"
          aria-label={t('dna.translate.visual')}
          style={{ inlineSize: '100%', maxBlockSize: '10rem', marginBlockStart: '0.5rem' }}
        >
          <rect
            className="dna-ribosome"
            x="120"
            y="18"
            width="400"
            height="58"
            rx="28"
            fill="#0d948855"
            stroke="#0d9488"
            strokeWidth="3"
          />
          <text x="320" y="40" textAnchor="middle" fontSize="12" fill="var(--color-text)">
            {t('dna.ribosome')}
          </text>
          {result.codons.map((c, i) => {
            const x = 38 + i * 96;
            return (
              <g key={i} opacity={playing && i !== currentCodonIndex ? 0.45 : 1}>
                <rect
                  x={x}
                  y={90}
                  width="78"
                  height="30"
                  rx="6"
                  fill={i === currentCodonIndex && playing ? '#0d9488' : 'var(--color-surface-2)'}
                  stroke="var(--color-border)"
                />
                <text
                  x={x + 39}
                  y={110}
                  textAnchor="middle"
                  fontSize="13"
                  fill={i === currentCodonIndex && playing ? '#fff' : 'var(--color-text)'}
                  fontWeight="700"
                >
                  {c}
                </text>
                {i === currentCodonIndex && playing && (
                  <>
                    <circle
                      cx={x + 39}
                      cy={105}
                      r="44"
                      fill="#0d9488"
                      opacity="0.16"
                      className="dna-bubble"
                    />
                    <g className="trna-drop">
                      <text
                        x={x + 39}
                        y={72}
                        textAnchor="middle"
                        fontSize="11"
                        fill="var(--color-text)"
                      >
                        tRNA {c.replace(/./g, (b) => ({ A: 'U', U: 'A', C: 'G', G: 'C' })[b] ?? b)}
                      </text>
                      <circle cx={x + 39} cy="60" r="7" fill="#f59e0b" opacity="0.85" />
                    </g>
                    <text
                      x={x + 39}
                      y={140}
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--color-text)"
                    >
                      {codonToAminoAcid(c)?.abbr}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
        <div className="row" aria-live="polite" data-testid="aa-chain">
          {shownAas.map((a, i) => (
            <span
              key={i}
              className="badge"
              title={a.name}
              style={{ borderColor: a.hydrophobic ? '#f59e0b' : '#3b82f6' }}
            >
              {a.abbr}
            </span>
          ))}
          {step === 0 && <span className="badge">{t('dna.translate.empty')}</span>}
        </div>
        {result.stoppedAtStop && step > 0 && (
          <p className="badge">{t('dna.translate.stopReached')}</p>
        )}
        <details style={{ marginBlockStart: '0.5rem', fontSize: 'var(--text-small)' }}>
          <summary>{t('part.source')}</summary>
          <p>{t('dna.translate.source')}</p>
        </details>
      </Panel>

      <Panel title={t('dna.codonTable.title')}>
        <p>{t('dna.codonTable.hint')}</p>
        <div className="row" role="group" aria-label={t('dna.codonTable.label')}>
          {([base1, base2, base3] as const).map((b, idx) => (
            <select
              key={idx}
              aria-label={`${t('dna.codonTable.base')} ${idx + 1}`}
              value={b}
              onChange={(e) => {
                const val = e.target.value as 'U' | 'A' | 'C' | 'G';
                if (idx === 0) setBase1(val);
                else if (idx === 1) setBase2(val);
                else setBase3(val);
              }}
            >
              {['U', 'A', 'C', 'G'].map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          ))}
          <span className="badge" data-testid="codon-result">
            {codon} → {aa ? `${aa.abbr} (${locale === 'fa' ? aa.fa : aa.name})` : '?'}
          </span>
          <span className="badge">tRNA {anticodon}</span>
        </div>
        <details style={{ marginBlockStart: '0.5rem' }}>
          <summary>{t('dna.codonTable.all')}</summary>
          <div className="codon-grid">
            {CODON_KEYS.map((c) => (
              <button
                key={c}
                type="button"
                className="badge"
                onClick={() => {
                  setBase1(c[0] as 'U');
                  setBase2(c[1] as 'U');
                  setBase3(c[2] as 'U');
                }}
                aria-label={`${c} ${codonToAminoAcid(c)?.abbr}`}
              >
                {c} {codonToAminoAcid(c)?.abbr}
              </button>
            ))}
          </div>
        </details>
      </Panel>
    </div>
  );
}

function MutationPanel({ dna, onApply }: { dna: DnaBase[]; onApply: (next: DnaBase[]) => void }) {
  const { t, locale } = useI18n();
  const [type, setType] = useState<MutationType>('substitution');
  const [position, setPosition] = useState(5);
  const [base, setBase] = useState<DnaBase>('A');
  const pos = Math.max(0, Math.min(dna.length - 1, position - 1));
  const result = useMemo(
    () => classifyMutation(dna, type, pos, base, true),
    [dna, type, pos, base],
  );
  const [applied, setApplied] = useState(false);
  return (
    <Panel title={t('mutation.title')}>
      <p>{t('mutation.hint')}</p>
      <div className="row" role="group" aria-label={t('mutation.type')}>
        {(['substitution', 'insertion', 'deletion'] as MutationType[]).map((m) => (
          <Button
            key={m}
            variant={type === m ? 'primary' : 'default'}
            aria-pressed={type === m}
            onClick={() => {
              setType(m);
              setApplied(false);
            }}
          >
            {t(`mutation.${m}` as Parameters<typeof t>[0])}
          </Button>
        ))}
      </div>
      <div className="field">
        <label htmlFor="mut-pos">
          {t('mutation.position')}: {position}
        </label>
        <input
          id="mut-pos"
          type="range"
          min={1}
          max={dna.length}
          value={position}
          onChange={(e) => {
            setPosition(Number(e.target.value));
            setApplied(false);
          }}
        />
      </div>
      {type !== 'deletion' && (
        <div className="field">
          <span>{t('mutation.base')}</span>
          <select
            aria-label={t('mutation.base')}
            value={base}
            onChange={(e) => {
              setBase(e.target.value as DnaBase);
              setApplied(false);
            }}
          >
            {['A', 'T', 'C', 'G'].map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="stack" data-testid="mutation-result" aria-live="polite">
        <div className="row">
          <span className="badge">
            {t('mutation.effect')}: {t(`mutation.${result.effect}` as Parameters<typeof t>[0])}
          </span>
          <span className="badge">
            {locale === 'fa' ? t('mutation.reference') : 'Reference'}:{' '}
            {result.referenceProtein || '—'}
          </span>
          <span className="badge">
            {locale === 'fa' ? t('mutation.mutant') : 'Mutant'}: {result.mutantProtein || '—'}
          </span>
        </div>
        <div className="row" aria-label={t('mutation.mutatedDna')}>
          {dna.map((b, i) => (
            <span
              key={i}
              className="badge"
              style={{
                background: result.dna[i] !== b ? 'var(--color-warning-bg)' : undefined,
                borderColor: i === pos ? 'var(--color-primary)' : undefined,
              }}
            >
              {i + 1}:{b}→{result.dna[i] ?? '·'}
            </span>
          ))}
        </div>
        <p>{t(`mutation.explain.${result.effect}` as Parameters<typeof t>[0])}</p>
      </div>
      <div className="row" style={{ marginBlockStart: '0.5rem' }}>
        <Button
          variant="primary"
          disabled={applied}
          onClick={() => {
            onApply(result.dna);
            setApplied(true);
          }}
        >
          {applied ? t('mutation.applied') : t('mutation.apply')}
        </Button>
        <details style={{ fontSize: 'var(--text-small)' }}>
          <summary>{t('part.source')}</summary>
          <p>{t('mutation.source')}</p>
        </details>
      </div>
    </Panel>
  );
}

const FOLD_DEMO_MRNA = [
  'AUG',
  'GUC',
  'AUU',
  'UUG',
  'UUU',
  'GAA',
  'AAA',
  'GAC',
  'UGC',
  'CAU',
  'GGA',
  'CCU',
  'UAC',
  'UAA',
];

function ProteinFoldPanel() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const [foldAmount, setFoldAmount] = useState(0);
  const [folding, setFolding] = useState(false);
  const chain = useMemo(
    () =>
      translate(FOLD_DEMO_MRNA.join('').split('') as Parameters<typeof translate>[0]).aminoAcids,
    [],
  );
  const folded = useMemo(() => foldChain(chain), [chain]);
  const unfolded = useMemo(
    () =>
      chain.map((aa, i) => ({
        ...folded[i]!,
        x: -120 + (240 * i) / Math.max(1, chain.length - 1),
        y: (i % 2 === 0 ? -1 : 1) * 12,
        abbr: aa.abbr,
        hydrophobic: aa.hydrophobic,
      })),
    [chain, folded],
  );

  useEffect(() => {
    if (!folding) return;
    if (foldAmount >= 100) {
      setFolding(false);
      return;
    }
    const id = window.setTimeout(() => setFoldAmount((v) => Math.min(100, v + 5)), 55);
    return () => window.clearTimeout(id);
  }, [folding, foldAmount]);

  const startFold = () => {
    if (settings.reduceMotion) {
      setFoldAmount(100);
      setFolding(false);
      return;
    }
    setFoldAmount(0);
    setFolding(true);
  };

  const points = folded.map((p, i) => {
    const u = unfolded[i]!;
    const k = foldAmount / 100;
    return { ...p, x: u.x + (p.x - u.x) * k, y: u.y + (p.y - u.y) * k };
  });

  return (
    <Panel title={t('fold.title')}>
      <p>{t('fold.hint')}</p>
      <p className="badge">
        {t('fold.illustrative')} {t('honesty.simplification')}
      </p>
      <Slider
        label={t('fold.amount')}
        value={foldAmount}
        min={0}
        max={100}
        onChange={setFoldAmount}
        valueText={`${foldAmount}%`}
      />
      <div className="row">
        <Button variant="primary" onClick={startFold} disabled={folding}>
          {t('fold.animate')}
        </Button>
        <Button
          onClick={() => {
            setFoldAmount(0);
            setFolding(false);
          }}
        >
          {t('fold.reset')}
        </Button>
      </div>
      <svg
        viewBox="-150 -110 300 220"
        role="img"
        aria-label={t('fold.visual')}
        data-testid="fold-visual"
        style={{
          inlineSize: '100%',
          maxBlockSize: '18rem',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
          marginBlockStart: '0.5rem',
        }}
      >
        <polyline
          className="fold-protein"
          points={points.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="11"
              fill={p.hydrophobic ? '#f59e0b' : '#3b82f6'}
              stroke="#fff"
              strokeWidth="1.5"
            />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">
              {p.abbr}
            </text>
          </g>
        ))}
      </svg>
      <p className="row" style={{ fontSize: 'var(--text-small)' }}>
        <span className="badge" style={{ borderColor: '#f59e0b' }}>
          {t('fold.hydrophobic')}: {chain.filter((a) => a.hydrophobic).length}
        </span>
        <span className="badge" style={{ borderColor: '#3b82f6' }}>
          {t('fold.hydrophilic')}: {chain.filter((a) => !a.hydrophobic).length}
        </span>
      </p>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {chain.map((a) => (locale === 'fa' ? a.fa : a.abbr)).join(' · ')}
      </p>
    </Panel>
  );
}
