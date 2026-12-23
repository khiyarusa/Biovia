import { useI18n } from '@/lib/i18n';
import { EmptyState } from '@/design/states/States';

export function MissionsPage() {
  const { t } = useI18n();
  return (
    <main id="main-content" tabIndex={-1} className="hero-canvas">
      <EmptyState title={t('empty.title')} body={t('home.missionsHint')} />
    </main>
  );
}
