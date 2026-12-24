import { useMemo, useState } from 'react';
import { emitAppEvent } from '@/lib/events';
import { useI18n } from '@/lib/i18n';
import { AmbientLife } from '@/design/AmbientLife';
import { Button, Panel, Slider, Tabs } from '@/design/components';
import { SPECIES, speciesById } from '@/content/ecology';
import {
  ecosystemHealth,
  energyPyramid,
  invasiveEvent,
  logisticStep,
  predatorPreyStep,
  shannonIndex,
  simulateClimate,
  speciesForHabitat,
  validateFoodWeb,
} from '@/sim/ecology';

type EcoTab = 'species' | 'web' | 'populations' | 'climate';

export function EcologyLab() {
  const { t, locale } = useI18n();
  const [tab, setTab] = useState<EcoTab>('species');
  const [web, setWeb] = useState<string[]>([]);
  const [pop, setPop] = useState(40);
  const [r, setR] = useState(0.4);
  const [k, setK] = useState(200);
  const [history, setHistory] = useState<number[]>([40]);
  const [pp, setPp] = useState({ prey: 40, predator: 8 });
  const [ppHistory, setPpHistory] = useState<{ prey: number; predator: number }[]>([
    { prey: 40, predator: 8 },
  ]);
  const [note, setNote] = useState('');
  const [temperature, setTemperature] = useState(22);
  const [rainfall, setRainfall] = useState(55);
  const [co2, setCo2] = useState(420);
  const [shares, setShares] = useState([40, 30, 20, 10]);
  const webCheck = useMemo(
    () =>
      validateFoodWeb(
        web,
        web.map(() => 1000),
      ),
    [web],
  );
  const pyramid = energyPyramid(1000, 4);
  const climate = simulateClimate({ temperature, rainfall, co2 });
  const diversity = shannonIndex(shares);
  const health = ecosystemHealth(climate.producerGrowth, diversity);
  const updateShare = (idx: number, val: number) =>
    setShares(shares.map((s, i) => (i === idx ? val : s)));

  const stepPop = () => {
    emitAppEvent({ type: 'run-sim', target: 'ecology-logistic' });
    let p = pop;
    const next: number[] = [];
    for (let i = 0; i < 12; i++) {
      p = logisticStep(p, r, k, 0.3);
      next.push(p);
    }
    setPop(p);
    setHistory([...history, ...next].slice(-40));
  };
  const stepPP = () => {
    let s = pp;
    const next: { prey: number; predator: number }[] = [];
    for (let i = 0; i < 12; i++) {
      s = predatorPreyStep(s, 0.05, {
        preyGrowth: 0.8,
        predation: 0.03,
        predatorDeath: 0.4,
        conversion: 0.015,
      });
      next.push(s);
    }
    setPp(s);
    setPpHistory([...ppHistory, ...next].slice(-40));
  };
  const toggleSpecies = (id: string) =>
    setWeb((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const popPath = (arr: number[], max: number) =>
    arr
      .map((v, i) => `${10 + (i / Math.max(1, arr.length - 1)) * 280},${110 - (v / max) * 90}`)
      .join(' ');

  return (
    <section className="scene-v2 scene-ecology cell-explorer" data-testid="ecology-lab">
      <AmbientLife scene="ecology" />
      <Tabs
        label={t('eco.tabs')}
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'species', label: t('eco.tab.species') },
          { id: 'web', label: t('eco.tab.web') },
          { id: 'populations', label: t('eco.tab.pop') },
          { id: 'climate', label: t('eco.tab.climate') },
        ]}
      />
      <div style={{ marginBlockStart: '0.75rem' }}>
        {tab === 'species' && (
          <Panel title={t('eco.species.title')}>
            <p>{t('eco.species.hint')}</p>
            {(['temperate', 'desert', 'pond'] as const).map((hab) => (
              <div key={hab} style={{ marginBlockEnd: '0.75rem' }}>
                <h3>{t(`eco.habitat.${hab}` as Parameters<typeof t>[0])}</h3>
                <div className="kit-grid" data-testid={`eco-habitat-${hab}`}>
                  {speciesForHabitat(hab, SPECIES).map((s) => (
                    <article key={s.id} className="panel">
                      <strong>{s.name[locale]}</strong>
                      <p className="badge">{t(`eco.role.${s.role}` as Parameters<typeof t>[0])}</p>
                      <p style={{ fontSize: 'var(--text-small)' }}>{s.note[locale]}</p>
                      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
                        {s.label} · {s.source}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </Panel>
        )}
        {tab === 'web' && (
          <Panel title={t('eco.web.title')}>
            <p>{t('eco.web.hint')}</p>
            <div className="row" role="group" aria-label={t('eco.web.pick')}>
              {SPECIES.slice(0, 8).map((s) => (
                <Button
                  key={s.id}
                  variant={web.includes(s.id) ? 'primary' : 'default'}
                  aria-pressed={web.includes(s.id)}
                  onClick={() => toggleSpecies(s.id)}
                >
                  {s.name[locale]}
                </Button>
              ))}
            </div>
            <div className="state-card" data-testid="web-result">
              <p>
                {web.length === 0
                  ? t('eco.web.empty')
                  : webCheck.valid
                    ? t('eco.web.valid')
                    : t(`eco.web.${webCheck.error}` as Parameters<typeof t>[0])}
              </p>
              <div className="row">
                {web.map((id) => (
                  <span key={id} className="badge">
                    {speciesById(id)?.name[locale]}
                    {speciesById(id)?.role === 'producer'
                      ? ' 🌿'
                      : speciesById(id)?.role === 'predator'
                        ? ' ⚠'
                        : ' •'}
                  </span>
                ))}
              </div>
            </div>
            <h3>{t('eco.web.pyramid')}</h3>
            <div className="row" role="img" aria-label={t('eco.web.pyramid')}>
              {pyramid.map((e, i) => (
                <span
                  key={i}
                  className="badge"
                  style={{
                    inlineSize: `${100 - i * 18}%`,
                    background: `hsl(140 50% ${70 - i * 12}%)`,
                  }}
                >
                  {t('eco.web.level', { n: i + 1 })}: {e} kJ
                </span>
              ))}
            </div>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {t('eco.web.rule')}
            </p>
          </Panel>
        )}
        {tab === 'populations' && (
          <div className="stack">
            <Panel title={t('eco.pop.logistic')}>
              <Slider
                label={t('eco.pop.start')}
                value={pop}
                min={1}
                max={400}
                onChange={(v) => {
                  setPop(v);
                  setHistory([v]);
                }}
              />
              <Slider
                label={t('eco.pop.growth')}
                value={r}
                min={0.05}
                max={1}
                step={0.05}
                onChange={setR}
                valueText={r.toFixed(2)}
              />
              <Slider label={t('eco.pop.k')} value={k} min={20} max={1000} onChange={setK} />
              <div className="row">
                <Button variant="primary" onClick={stepPop}>
                  {t('eco.pop.run')}
                </Button>
                <Button
                  onClick={() => {
                    setPop(40);
                    setHistory([40]);
                  }}
                >
                  {t('eco.pop.reset')}
                </Button>
              </div>
              <svg
                viewBox="0 0 300 120"
                role="img"
                aria-label={t('eco.pop.graph')}
                style={{
                  inlineSize: 'min(360px, 100%)',
                  background: 'var(--color-surface-2)',
                  borderRadius: '1rem',
                }}
              >
                <polyline
                  points={popPath(history, Math.max(k, ...history))}
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="3"
                />
              </svg>
              <p className="badge" data-testid="logistic-result">
                {t('eco.pop.current')}: {pop}
              </p>
            </Panel>
            <Panel title={t('eco.pop.pp')}>
              <div className="row">
                <Button variant="primary" onClick={stepPP}>
                  {t('eco.pop.runPP')}
                </Button>
                <Button
                  onClick={() => {
                    const res = invasiveEvent(pp, 7);
                    setPp(res.state);
                    setNote(res.note);
                  }}
                >
                  {t('eco.pop.invasive')}
                </Button>
              </div>
              <svg
                viewBox="0 0 300 120"
                role="img"
                aria-label={t('eco.pop.graphPP')}
                style={{
                  inlineSize: 'min(360px, 100%)',
                  background: 'var(--color-surface-2)',
                  borderRadius: '1rem',
                }}
              >
                <polyline
                  points={popPath(
                    ppHistory.map((p) => p.prey),
                    200,
                  )}
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="3"
                />
                <polyline
                  points={popPath(
                    ppHistory.map((p) => p.predator),
                    200,
                  )}
                  fill="none"
                  stroke="#dc2626"
                  strokeWidth="3"
                />
              </svg>
              <p className="badge" data-testid="pp-result">
                {t('eco.pop.prey')}: {pp.prey} · {t('eco.pop.predator')}: {pp.predator}{' '}
                {note && `· ${t('eco.pop.invasiveNote')}`}
              </p>
            </Panel>
          </div>
        )}
        {tab === 'climate' && (
          <div className="stack">
            <Panel title={t('climate.title')}>
              <p>{t('climate.hint')}</p>
              <Slider
                label={t('climate.temp')}
                value={temperature}
                min={-10}
                max={50}
                onChange={setTemperature}
                valueText={`${temperature} °C`}
              />
              <Slider
                label={t('climate.rain')}
                value={rainfall}
                min={0}
                max={100}
                onChange={setRainfall}
                valueText={`${rainfall}%`}
              />
              <Slider
                label={t('climate.co2')}
                value={co2}
                min={300}
                max={1000}
                step={10}
                onChange={setCo2}
                valueText={`${co2} ppm`}
              />
              <div className="row" data-testid="climate-result" aria-live="polite">
                <span className="badge">
                  {t('climate.growth')}: {climate.producerGrowth}%
                </span>
                <span className="badge">{t(climate.labelKey as Parameters<typeof t>[0])}</span>
              </div>
              <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
                {t('climate.note')}
              </p>
            </Panel>
            <Panel title={t('bio.title')}>
              <p>{t('bio.hint')}</p>
              {['Species A', 'Species B', 'Species C', 'Species D'].map((name, i) => (
                <Slider
                  key={name}
                  label={`${t('bio.share')} ${name}`}
                  value={shares[i] ?? 0}
                  min={0}
                  max={100}
                  onChange={(v) => updateShare(i, v)}
                  valueText={`${shares[i]}%`}
                />
              ))}
              <div className="row" data-testid="biodiversity-result" aria-live="polite">
                <span className="badge">
                  {t('bio.shannon')}: {diversity}
                </span>
                <span className="badge">
                  {t('bio.health')}: {health}/100
                </span>
              </div>
              <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
                {t('bio.note')}
              </p>
            </Panel>
          </div>
        )}
      </div>
    </section>
  );
}
