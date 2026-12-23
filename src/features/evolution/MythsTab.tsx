import { useI18n } from '@/lib/i18n';
import { Panel } from '@/design/components';
import { MYTHS } from '@/content/evolution';

export function MythsTab() {
  const { t, locale } = useI18n();
  return (
    <Panel title={t('evo.myths.title')}>
      <p>{t('evo.myths.hint')}</p>
      <div className="kit-grid">
        {MYTHS.map((m) => (
          <article key={m.id} className="panel" data-testid={`myth-${m.id}`}>
            <p className="badge">{t('evo.myths.myth')}</p>
            <p>
              <s>{locale === 'fa' ? m.myth.fa : m.myth.en}</s>
            </p>
            <p className="badge">{t('evo.myths.fact')}</p>
            <p>{locale === 'fa' ? m.fact.fa : m.fact.en}</p>
            <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
              {m.label} · {m.source}
            </p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
