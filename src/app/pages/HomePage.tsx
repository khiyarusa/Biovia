import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';

export function HomePage({
  onNavigate,
}: {
  onNavigate: (route: 'explore' | 'missions' | 'library') => void;
}) {
  const { t } = useI18n();
  const settings = useSettings();
  const choices = [
    { id: 'explore' as const, icon: '🧬', title: t('home.explore'), body: t('home.exploreHint') },
    {
      id: 'missions' as const,
      icon: '🧭',
      title: t('home.missions'),
      body: t('home.missionsHint'),
    },
    { id: 'library' as const, icon: '📚', title: t('home.library'), body: t('home.libraryHint') },
  ];
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="hero-canvas home-shell"
      aria-label={t('app.tagline')}
    >
      <div className="home-aurora" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="molecule-ring" />
      </div>
      <div className="stack home-content">
        <div className="row home-topline">
          <p className="home-tagline">{t('app.tagline')}</p>
          <span className="badge" data-testid="theme-badge">
            {settings.theme === 'dark' ? '🌙' : '☀'} {settings.theme}
          </span>
        </div>
        <div className="home-grid" data-testid="home-choices">
          {choices.map((c) => (
            <button
              key={c.id}
              className="choice-card"
              type="button"
              onClick={() => onNavigate(c.id)}
              data-testid={`home-${c.id}`}
            >
              <span className="choice-icon" aria-hidden="true">
                {c.icon}
              </span>
              <h2>{c.title}</h2>
              <p>{c.body}</p>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
