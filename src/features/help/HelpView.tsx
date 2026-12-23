import { useI18n } from '@/lib/i18n';
import { Panel } from '@/design/components';
import { HELP_FAQ, HELP_GUIDE, HELP_TROUBLESHOOTING, RELEASE_NOTES_1_0 } from '@/content/help';
import { appVersion } from '@/lib/version';

export function HelpView() {
  const { t, locale } = useI18n();
  const L = (v: { en: string; fa: string }) => (locale === 'fa' ? v.fa : v.en);
  return (
    <div className="stack" data-testid="help-view">
      <Panel title={t('help.title')}>
        <p>{t('help.intro')}</p>
        <p className="badge">
          {t('app.version', { version: appVersion })} · {t('help.localOnly')}
        </p>
        <h3>{t('help.guide')}</h3>
        <ol>
          {HELP_GUIDE.map((entry) => (
            <li key={entry.id} data-testid={`help-${entry.id}`}>
              <strong>{L(entry.title)}</strong>
              <p>{L(entry.body)}</p>
            </li>
          ))}
        </ol>
      </Panel>
      <Panel title={t('help.faq')}>
        {HELP_FAQ.map((entry) => (
          <details key={entry.id} data-testid={`faq-${entry.id}`}>
            <summary>{L(entry.title)}</summary>
            <p>{L(entry.body)}</p>
          </details>
        ))}
      </Panel>
      <Panel title={t('help.troubleshooting')}>
        {HELP_TROUBLESHOOTING.map((entry) => (
          <article key={entry.id} data-testid={`trouble-${entry.id}`}>
            <strong>{L(entry.title)}</strong>
            <p>{L(entry.body)}</p>
          </article>
        ))}
      </Panel>
      <Panel title={t('help.releaseNotes')}>
        <div data-testid="release-notes">
          <p>
            <strong>
              v{RELEASE_NOTES_1_0.version} — {RELEASE_NOTES_1_0.date}
            </strong>
          </p>
          <p>{L(RELEASE_NOTES_1_0.summary)}</p>
          <h3>{t('help.verified')}</h3>
          <p>{L(RELEASE_NOTES_1_0.verified)}</p>
          <h3>{t('help.simplified')}</h3>
          <p>{L(RELEASE_NOTES_1_0.simplified)}</p>
          <h3>{t('help.limits')}</h3>
          <p>{L(RELEASE_NOTES_1_0.limits)}</p>
        </div>
      </Panel>
    </div>
  );
}
