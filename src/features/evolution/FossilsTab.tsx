import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { evolutionLod } from './lod';
import { Panel, Slider } from '@/design/components';
import { EmptyState } from '@/design/states/States';
import { FOSSILS } from '@/content/evolution';

export function FossilsTab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = evolutionLod(tier);
  const [maxAge, setMaxAge] = useState(3000);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const shown = useMemo(
    () => [...FOSSILS].filter((f) => f.ageMa <= maxAge).sort((a, b) => b.ageMa - a.ageMa),
    [maxAge],
  );
  const selected = shown.find((f) => f.id === selectedId) ?? null;
  const markers =
    lod.timelineMarkers === 'compact'
      ? shown.filter((f) => f.transitional || f.id === selectedId)
      : shown;

  return (
    <Panel title={t('evo.fossils.title')}>
      <p>{t('evo.fossils.hint')}</p>
      <Slider
        label={t('evo.fossils.timeline')}
        value={maxAge}
        min={1}
        max={3000}
        step={50}
        onChange={setMaxAge}
        valueText={`${maxAge} Ma`}
      />
      <p className="badge" data-testid="fossil-count">
        {shown.length} {t('evo.fossils.label')}
      </p>
      <div
        style={{
          position: 'relative',
          blockSize: '3.5rem',
          background: 'var(--color-surface-2)',
          borderRadius: '1rem',
          marginBlockEnd: '0.75rem',
        }}
        role="img"
        aria-label={t('evo.fossils.label')}
      >
        {markers.map((f) => (
          <button
            key={f.id}
            type="button"
            title={locale === 'fa' ? f.name.fa : f.name.en}
            aria-label={`${locale === 'fa' ? f.name.fa : f.name.en} — ${f.ageMa} Ma`}
            onClick={() => setSelectedId(f.id)}
            style={{
              position: 'absolute',
              insetBlockStart: f.transitional ? '0.5rem' : '1.75rem',
              insetInlineStart: `${Math.min(94, (f.ageMa / 3000) * 94 + 2)}%`,
              inlineSize: '1.4rem',
              blockSize: '1.4rem',
              borderRadius: f.transitional ? '0.2rem' : '50%',
              border: selectedId === f.id ? '3px solid #7c3aed' : '1px solid #475569',
              background: f.transitional ? '#0d9488' : '#2563eb',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
      {shown.length === 0 ? (
        <EmptyState title={t('evo.fossils.emptyTitle')} body={t('evo.fossils.emptyBody')} />
      ) : (
        <div className="kit-grid">
          {shown.map((f) => (
            <article key={f.id} className="panel" data-testid={`fossil-${f.id}`}>
              <strong>{locale === 'fa' ? f.name.fa : f.name.en}</strong>
              <p className="badge">
                {f.ageMa} Ma ({f.ageRange.min}–{f.ageRange.max}) · {f.label}
              </p>
              <p style={{ fontSize: 'var(--text-small)' }}>
                {locale === 'fa' ? f.significance.fa : f.significance.en}
              </p>
              {f.transitional && <span className="badge">{t('evo.fossils.transitional')}</span>}
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedId(f.id)}
                  aria-pressed={selectedId === f.id}
                >
                  {t('evo.fossils.select')}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      <div className="state-card" data-testid="fossil-detail" aria-live="polite">
        {selected ? (
          <>
            <strong>{locale === 'fa' ? selected.name.fa : selected.name.en}</strong>
            <p>
              {t('evo.fossils.location')}:{' '}
              {locale === 'fa' ? selected.location.fa : selected.location.en}
            </p>
            <p>
              {t('evo.fossils.significance')}:{' '}
              {locale === 'fa' ? selected.significance.fa : selected.significance.en}
            </p>
            <p>
              {t('evo.fossils.method')}:{' '}
              {locale === 'fa' ? selected.datingMethod.fa : selected.datingMethod.en}
            </p>
            <span className="badge">
              {selected.transitional ? t('evo.fossils.transitional') : selected.label}
            </span>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {selected.label} · {selected.source}
            </p>
          </>
        ) : (
          <p>{t('evo.fossils.pick')}</p>
        )}
      </div>
      <div className="state-card">
        <strong>{t('evo.fossils.methodTitle')}</strong>
        <p>{t('evo.fossils.methodText')}</p>
        <span className="badge">{t('honesty.simplification')}</span>
      </div>
    </Panel>
  );
}
