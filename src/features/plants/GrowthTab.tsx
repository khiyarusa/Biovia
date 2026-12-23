import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel } from '@/design/components';
import { PLANT_STAGES } from '@/content/plants';
import { nextGrowthStage, tropismBend } from '@/sim/plants';

export function GrowthTab() {
  const { t, locale } = useI18n();
  const [stage, setStage] = useState(0);
  const [lightDir, setLightDir] = useState<-1 | 0 | 1>(1);
  const [gravity, setGravity] = useState(true);
  const active = PLANT_STAGES[stage] ?? PLANT_STAGES[0]!;
  const bend = tropismBend(lightDir, gravity);

  return (
    <Panel title={t('plant.growth.title')}>
      <p>{t('plant.growth.hint')}</p>
      <div className="row">
        <Button
          variant="primary"
          onClick={() => setStage((s) => nextGrowthStage(s))}
          disabled={stage === PLANT_STAGES.length - 1}
        >
          {t('plant.growth.next')}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setStage(0);
            setLightDir(1);
            setGravity(true);
          }}
        >
          {t('evo.reset')}
        </Button>
      </div>
      <svg
        viewBox="0 0 300 180"
        role="img"
        aria-label={t('plant.growth.diagram')}
        data-testid="plant-growth-svg"
        style={{
          inlineSize: 'min(380px, 100%)',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
        }}
      >
        <line x1={20} y1={150} x2={280} y2={150} stroke="#92400e" strokeWidth={4} />
        {stage === 0 && <ellipse cx={150} cy={142} rx={12} ry={8} fill="#a16207" />}
        {stage >= 1 && (
          <g
            style={{
              transformOrigin: '150px 150px',
              transform: `rotate(${bend}deg)`,
              transition: 'transform 0.25s ease',
            }}
          >
            <line x1={150} y1={150} x2={150} y2={95} stroke="#15803d" strokeWidth={5} />
            <ellipse
              cx={128}
              cy={112}
              rx={18}
              ry={9}
              fill="#22c55e"
              transform="rotate(-25 128 112)"
            />
            <ellipse
              cx={172}
              cy={106}
              rx={18}
              ry={9}
              fill="#22c55e"
              transform="rotate(25 172 106)"
            />
          </g>
        )}
        {stage === 2 && (
          <g>
            <circle cx={150} cy={86} r={16} fill="#f472b6" />
            <circle cx={150} cy={86} r={6} fill="#facc15" />
          </g>
        )}
        {stage === 3 && (
          <g>
            <ellipse cx={150} cy={100} rx={10} ry={16} fill="#a16207" />
            <circle cx={138} cy={124} r={4} fill="#78350f" />
            <circle cx={162} cy={126} r={4} fill="#78350f" />
          </g>
        )}
        <text x={lightDir < 0 ? 20 : lightDir > 0 ? 260 : 150} y={24} fontSize={14} fill="#f59e0b">
          ☀
        </text>
      </svg>
      <div className="state-card" data-testid="growth-stage" aria-live="polite">
        <strong>
          {stage + 1}/{PLANT_STAGES.length} — {locale === 'fa' ? active.name.fa : active.name.en}
        </strong>
        <p>{locale === 'fa' ? active.detail.fa : active.detail.en}</p>
      </div>
      <div className="row" role="group" aria-label={t('plant.growth.tropism')}>
        <Button variant={lightDir === -1 ? 'primary' : 'default'} onClick={() => setLightDir(-1)}>
          {t('plant.growth.lightStart')}
        </Button>
        <Button variant={lightDir === 0 ? 'primary' : 'default'} onClick={() => setLightDir(0)}>
          {t('plant.growth.lightTop')}
        </Button>
        <Button variant={lightDir === 1 ? 'primary' : 'default'} onClick={() => setLightDir(1)}>
          {t('plant.growth.lightEnd')}
        </Button>
        <Button variant={gravity ? 'primary' : 'default'} onClick={() => setGravity((g) => !g)}>
          {gravity ? t('plant.growth.gravityOn') : t('plant.growth.gravityOff')}
        </Button>
      </div>
      <p className="badge">
        {t('plant.growth.bend')}: {bend}°
      </p>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('plant.growth.note')} <span className="badge">{t('honesty.illustrative')}</span>
      </p>
    </Panel>
  );
}
