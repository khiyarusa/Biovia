import { useMemo, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Dialog } from '@/design/components';
import { searchContent } from '@/sim/search';

export function GlobalSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, locale } = useI18n();
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchContent(query), [query]);

  const go = (href: string) => {
    onClose();
    window.location.hash = href;
  };

  return (
    <Dialog
      open={open}
      title={t('search.title')}
      onClose={onClose}
      closeLabel={t('settings.close')}
    >
      <label className="field">
        {t('search.label')}
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('search.placeholder')}
          maxLength={80}
        />
      </label>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('search.hint')}
      </p>
      {query.trim().length > 0 && results.length === 0 && (
        <p role="status" data-testid="search-empty">
          {t('search.noResults')}
        </p>
      )}
      <ul data-testid="search-results" aria-live="polite">
        {results.map((r) => (
          <li key={r.id} style={{ marginBlockEnd: '0.5rem' }}>
            <Button onClick={() => go(r.href)} data-testid={`search-result-${r.id}`}>
              <strong>{locale === 'fa' ? r.title.fa : r.title.en}</strong>
            </Button>{' '}
            <span className="badge">{t(`search.type.${r.type}` as Parameters<typeof t>[0])}</span>
            <p style={{ margin: '0.2rem 0', fontSize: 'var(--text-small)' }}>
              {locale === 'fa' ? r.subtitle.fa : r.subtitle.en}
            </p>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
