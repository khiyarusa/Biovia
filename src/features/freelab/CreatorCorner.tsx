import { useI18n } from '@/lib/i18n';
import { Panel } from '@/design/components';
import { appVersion } from '@/lib/version';

const LICENSES: { name: string; license: string; use: string }[] = [
  { name: 'React + React DOM', license: 'MIT', use: 'UI runtime' },
  { name: 'Three.js', license: 'MIT', use: '3D body atlas renderer' },
  { name: 'Vite', license: 'MIT', use: 'Build tool' },
  { name: 'Zod', license: 'MIT', use: 'Content schema validation' },
  { name: 'Zustand', license: 'MIT', use: 'State utility' },
  { name: '@fontsource-variable/inter', license: 'SIL OFL 1.1', use: 'Latin font' },
  { name: '@fontsource-variable/vazirmatn', license: 'SIL OFL 1.1', use: 'Persian font' },
];

export function CreatorCorner() {
  const { t, locale } = useI18n();
  return (
    <div className="stack" data-testid="creator-corner">
      <Panel title={t('creator.title')}>
        <p>{t('creator.intro')}</p>
        <p>
          <strong>Amin</strong> — {t('creator.role')}
        </p>
        <ul>
          <li>
            Telegram:{' '}
            <a href="https://t.me/mozrd" target="_blank" rel="noreferrer">
              @mozrd
            </a>
          </li>
          <li>
            Rubika:{' '}
            <a href="https://rubika.ir/angosht0" target="_blank" rel="noreferrer">
              @angosht0
            </a>
          </li>
        </ul>
        <p>
          {t('creator.version', { version: appVersion })} · {t('creator.offline')}
        </p>
      </Panel>
      <Panel title={t('creator.honestyTitle')}>
        <p>{t('creator.honestyIntro')}</p>
        <ul>
          <li>
            <span className="badge">{t('honesty.verified')}</span> — {t('creator.honesty.verified')}
          </li>
          <li>
            <span className="badge">{t('honesty.simplification')}</span> —{' '}
            {t('creator.honesty.simplification')}
          </li>
          <li>
            <span className="badge">{t('honesty.illustrative')}</span> —{' '}
            {t('creator.honesty.illustrative')}
          </li>
          <li>
            <span className="badge">{t('honesty.estimate')}</span> — {t('creator.honesty.estimate')}
          </li>
          <li>
            <span className="badge">{t('honesty.notMedical')}</span> —{' '}
            {t('creator.honesty.notMedical')}
          </li>
          <li>
            <span className="badge">{t('honesty.planned')}</span> — {t('creator.honesty.planned')}
          </li>
        </ul>
      </Panel>
      <Panel title={t('creator.licensesTitle')}>
        <p>{t('creator.licensesIntro')}</p>
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">{locale === 'fa' ? 'بسته' : 'Package'}</th>
              <th scope="col">{locale === 'fa' ? 'پروانه' : 'Licence'}</th>
              <th scope="col">{locale === 'fa' ? 'کاربرد' : 'Use'}</th>
            </tr>
          </thead>
          <tbody>
            {LICENSES.map((l) => (
              <tr key={l.name}>
                <td>{l.name}</td>
                <td>{l.license}</td>
                <td>{l.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('creator.contentNote')}
        </p>
      </Panel>
    </div>
  );
}
