import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/design/components';
import { SettingsPanel } from '@/features/settings/SettingsPanel';
import { QuizSection } from '@/features/quiz/QuizSection';
import { FlashcardsSection } from '@/features/quiz/FlashcardsSection';
import { FreeLab } from '@/features/freelab/FreeLab';
import { Gallery } from '@/features/freelab/Gallery';
import { CreatorCorner } from '@/features/freelab/CreatorCorner';
import { GlossaryView } from '@/features/search/GlossaryView';
import { HelpView } from '@/features/help/HelpView';

type LibraryView =
  'quizzes' | 'flashcards' | 'glossary' | 'lab' | 'gallery' | 'creator' | 'help' | 'settings';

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
            variant={view === 'flashcards' ? 'primary' : 'default'}
            aria-pressed={view === 'flashcards'}
            onClick={() => setView('flashcards')}
          >
            {t('library.flashcards')}
          </Button>
          <Button
            variant={view === 'glossary' ? 'primary' : 'default'}
            aria-pressed={view === 'glossary'}
            onClick={() => setView('glossary')}
          >
            {t('library.glossary')}
          </Button>
          <Button
            variant={view === 'lab' ? 'primary' : 'default'}
            aria-pressed={view === 'lab'}
            onClick={() => setView('lab')}
          >
            {t('library.lab')}
          </Button>
          <Button
            variant={view === 'gallery' ? 'primary' : 'default'}
            aria-pressed={view === 'gallery'}
            onClick={() => setView('gallery')}
          >
            {t('library.gallery')}
          </Button>
          <Button
            variant={view === 'creator' ? 'primary' : 'default'}
            aria-pressed={view === 'creator'}
            onClick={() => setView('creator')}
          >
            {t('library.creator')}
          </Button>
          <Button
            variant={view === 'help' ? 'primary' : 'default'}
            aria-pressed={view === 'help'}
            onClick={() => setView('help')}
          >
            {t('library.help')}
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
        {view === 'flashcards' && <FlashcardsSection />}
        {view === 'glossary' && <GlossaryView />}
        {view === 'lab' && <FreeLab />}
        {view === 'gallery' && <Gallery />}
        {view === 'creator' && <CreatorCorner />}
        {view === 'help' && <HelpView />}
        {view === 'settings' && <SettingsPanel onClose={() => setView('quizzes')} />}
      </div>
    </main>
  );
}
