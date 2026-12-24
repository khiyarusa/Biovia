import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel, Slider } from '@/design/components';
import { useSettings } from '@/features/settings/useSettings';
import { BRAIN_REGIONS, brainRegionById } from '@/content/brain';
import { simulateSynapse } from '@/sim/neuron';

export function NeuronLab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const [exc, setExc] = useState(6);
  const [inh, setInh] = useState(3);
  const [caffeine, setCaffeine] = useState(0);
  const [firing, setFiring] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [regionId, setRegionId] = useState(BRAIN_REGIONS[0]!.id);
  const region = brainRegionById(regionId) ?? BRAIN_REGIONS[0]!;
  const syn = simulateSynapse({ excitatory: exc, inhibitory: inh, caffeineLevel: caffeine });

  useEffect(() => {
    if (!firing) return;
    if (settings.reduceMotion) {
      setPulse(1);
      setFiring(false);
      return;
    }
    if (pulse >= 1) {
      setFiring(false);
      return;
    }
    const id = window.setTimeout(() => setPulse((p) => Math.min(1, p + 0.05)), 45);
    return () => window.clearTimeout(id);
  }, [firing, pulse, settings.reduceMotion]);

  const fire = () => {
    setPulse(0);
    setFiring(true);
  };

  return (
    <div className="stack">
      <Panel title={t('neuron.title')}>
        <p>{t('neuron.hint')}</p>
        <svg
          viewBox="0 0 520 180"
          role="img"
          aria-label={t('neuron.visual')}
          style={{
            inlineSize: '100%',
            maxBlockSize: '13rem',
            background: 'var(--color-surface-2)',
            borderRadius: '1rem',
          }}
        >
          <circle
            className="neuron-soma"
            cx="90"
            cy="90"
            r="34"
            fill="#c4b5fd"
            stroke="#6d28d9"
            strokeWidth="3"
          />
          <path
            d="M60 70 L25 50 M60 95 L20 105 M65 115 L35 145"
            stroke="#7c3aed"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <text x="90" y="94" textAnchor="middle" fontSize="10" fill="#1e1b4b">
            soma
          </text>
          <path d="M124 90 L330 90" stroke="#7c3aed" strokeWidth="8" />
          {[170, 220, 270].map((x) => (
            <rect
              key={x}
              x={x}
              y="80"
              width="32"
              height="20"
              rx="10"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="2"
            />
          ))}
          <path d="M330 90 L380 70 M330 90 L380 110" stroke="#7c3aed" strokeWidth="3" />
          <circle cx="410" cy="90" r="26" fill="#a7f3d0" stroke="#047857" strokeWidth="3" />
          <text x="410" y="94" textAnchor="middle" fontSize="10" fill="#064e3b">
            synapse
          </text>
          <circle
            className="neuron-pulse"
            r="8"
            cx={130 + pulse * 310}
            cy={90}
            fill="#ef4444"
            opacity={firing || pulse > 0 ? 1 : 0.2}
          />
          {Array.from({ length: syn.vesiclesReleased }, (_, i) => (
            <circle
              key={i}
              cx={412 + (i % 4) * 6}
              cy={72 - i * 3}
              r="3"
              fill={exc >= inh ? '#16a34a' : '#dc2626'}
            />
          ))}
        </svg>
        <div className="row">
          <Button variant="primary" onClick={fire}>
            {t('neuron.fire')}
          </Button>
          <span className="badge">
            {t('neuron.state')}: {syn.blocked ? t('neuron.blocked') : t('neuron.firing')}
          </span>
        </div>
        <div className="grid-2" style={{ marginBlockStart: '0.5rem' }}>
          <Slider label={t('neuron.excitatory')} value={exc} min={0} max={10} onChange={setExc} />
          <Slider label={t('neuron.inhibitory')} value={inh} min={0} max={10} onChange={setInh} />
          <Slider
            label={t('neuron.caffeine')}
            value={Math.round(caffeine * 100)}
            min={0}
            max={100}
            onChange={(v) => setCaffeine(v / 100)}
            valueText={`${Math.round(caffeine * 100)}%`}
          />
        </div>
        <div className="row" data-testid="synapse-result" aria-live="polite">
          <span className="badge">
            {t('neuron.net')}: {syn.net}
          </span>
          <span className="badge">
            {t('neuron.rate')}: {syn.firingRate} Hz
          </span>
          <span className="badge">
            {t('neuron.vesicles')}: {syn.vesiclesReleased}
          </span>
          <span className="badge">
            {t('neuron.state')}: {syn.blocked ? t('neuron.blocked') : t('neuron.firing')}
          </span>
        </div>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('neuron.drugNote')}
        </p>
      </Panel>
      <Panel title={t('brain.title')}>
        <p>{t('brain.hint')}</p>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <svg
            viewBox="0 0 300 190"
            role="img"
            aria-label={t('brain.visual')}
            style={{
              flex: '1 1 17rem',
              background: 'var(--color-surface-2)',
              borderRadius: '1rem',
            }}
          >
            <ellipse
              cx="160"
              cy="90"
              rx="105"
              ry="68"
              fill="#fbcfe8"
              stroke="#9d174d"
              strokeWidth="3"
            />
            <path
              d="M75 60 Q160 20 240 60"
              fill="none"
              stroke="#9d174d"
              strokeWidth="2"
              strokeDasharray="4 3"
            />
            <ellipse
              cx="240"
              cy="140"
              rx="34"
              ry="22"
              fill="#ddd6fe"
              stroke="#5b21b6"
              strokeWidth="2"
            />
            <rect
              x="158"
              y="145"
              width="24"
              height="34"
              rx="8"
              fill="#fde68a"
              stroke="#92400e"
              strokeWidth="2"
            />
            {BRAIN_REGIONS.map((r) => (
              <g
                key={r.id}
                role="button"
                tabIndex={0}
                aria-label={r.name[locale]}
                onClick={() => setRegionId(r.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setRegionId(r.id);
                }}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={r.position[0]}
                  cy={r.position[1]}
                  r="11"
                  fill={regionId === r.id ? '#0d9488' : '#fff'}
                  stroke="#9d174d"
                  strokeWidth="2"
                />
                <text
                  x={r.position[0]}
                  y={r.position[1] + 3}
                  textAnchor="middle"
                  fontSize="8"
                  fill={regionId === r.id ? '#fff' : '#831843'}
                >
                  {r.id.slice(0, 2)}
                </text>
              </g>
            ))}
          </svg>
          <div className="stack" style={{ flex: '1 1 16rem' }}>
            <div className="row" role="group" aria-label={t('brain.regions')}>
              {BRAIN_REGIONS.map((r) => (
                <Button
                  key={r.id}
                  variant={regionId === r.id ? 'primary' : 'default'}
                  aria-pressed={regionId === r.id}
                  onClick={() => setRegionId(r.id)}
                >
                  {r.name[locale]}
                </Button>
              ))}
            </div>
            <div className="state-card" data-testid="brain-detail">
              <h3>{region.name[locale]}</h3>
              <p>{region.function[locale]}</p>
              <span className="badge">{t('honesty.simplification')}</span>
              <p style={{ fontSize: 'var(--text-small)' }}>
                {t('part.source')}: {region.source}
              </p>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
