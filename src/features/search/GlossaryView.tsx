import { useI18n } from '@/lib/i18n';
import { Panel } from '@/design/components';
import { GLOSSARY } from '@/content/glossary';

export function GlossaryView() {
  const { t, locale } = useI18n();
  return (
    <Panel title={t('glossary.title')}>
      <p>{t('glossary.hint')}</p>
      <div className="kit-grid" data-testid="glossary-list">
        {GLOSSARY.map((g) => (
          <article key={g.id} className="panel" data-testid={`glossary-${g.id}`}>
            <strong>{locale === 'fa' ? g.term.fa : g.term.en}</strong>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? g.definition.fa : g.definition.en}
            </p>
            <p style={{ fontSize: 'var(--text-small)' }}>
              {t('glossary.example')}: {locale === 'fa' ? g.example.fa : g.example.en}
            </p>
            <span className="badge">{g.label}</span>
            <span className="badge">{g.source}</span>
          </article>
        ))}
      </div>
    </Panel>
  );
}
