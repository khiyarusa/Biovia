import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/design/components';
import { SettingsPanel } from '@/features/settings/SettingsPanel';
import { QuizSection } from '@/features/quiz/QuizSection';

type LibraryView = 'quizzes' | 'settings';

export function LibraryPage({ standaloneSettings = false }: { standaloneSettings?: boolean }) {
  const { t } = useI18n();
  const [view, setView] = useState<LibraryView>(standaloneSettings ? 'settings' : 'quizzes');
  return (
    <main id="main-content" tabIndex={-1} className="cell-explorer" data-testid="library">
      <div className="stack">
        <div className="row" role="group" aria-label={t('library.views')}>
          <h2 style={{ margin: 0, marginInlineEnd: 'auto' }}>{t('home.library')}</h2>
          <Button
            variant={view === 'quizzes' ? 'primary' : 'default'}
            aria-pressed={view === 'quizzes'}
            onClick={() => setView('quizzes')}
          >
            {t('library.quizzes')}
          </Button>
          <Button
            variant={view === 'settings' ? 'primary' : 'default'}
            aria-pressed={view === 'settings'}
            onClick={() => setView('settings')}
          >
            {t('settings.title')}
          </Button>
        </div>
        {view === 'quizzes' && <QuizSection />}
        {view === 'settings' && <SettingsPanel onClose={() => setView('quizzes')} />}
      </div>
    </main>
  );
}
