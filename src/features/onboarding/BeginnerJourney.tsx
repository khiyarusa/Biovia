import { useI18n } from '@/lib/i18n';
import { Button } from '@/design/components';

export type JourneyStepId = 'body' | 'heart' | 'cell' | 'dna';

export const JOURNEY_STEPS: JourneyStepId[] = ['body', 'heart', 'cell', 'dna'];

export function BeginnerJourney({
  step,
  onStep,
  onDismiss,
  floating = false,
}: {
  step: number;
  onStep: (next: number) => void;
  onDismiss: () => void;
  floating?: boolean;
}) {
  const { t, locale } = useI18n();
  const current = JOURNEY_STEPS[Math.min(step, JOURNEY_STEPS.length - 1)]!;
  const isLast = step >= JOURNEY_STEPS.length - 1;
  return (
    <section
      className={`panel journey-banner${floating ? ' journey-floating' : ''}`}
      data-testid="beginner-journey"
      data-step={current}
      aria-label={t('journey.title')}
    >
      <div className="row" style={{ alignItems: 'center' }}>
        <span className="badge journey-badge">{t('journey.title')}</span>
        <span className="badge" data-testid="journey-progress">
          {t('journey.progress', { current: step + 1, total: JOURNEY_STEPS.length })}
        </span>
        <span className="spacer" />
        <Button variant="ghost" onClick={onDismiss} aria-label={t('journey.dismiss')}>
          ×
        </Button>
      </div>
      <p style={{ marginBlock: '0.35rem' }} data-testid="journey-body">
        {t(`journey.step.${current}` as Parameters<typeof t>[0])}
      </p>
      <div className="row" role="group" aria-label={t('journey.steps')}>
        {JOURNEY_STEPS.map((id, i) => (
          <Button
            key={id}
            variant={i === step ? 'primary' : 'default'}
            aria-pressed={i === step}
            aria-label={`${t('journey.title')}: ${t(`journey.name.${id}` as Parameters<typeof t>[0])}`}
            onClick={() => onStep(i)}
          >
            {t(`journey.name.${id}` as Parameters<typeof t>[0])}
          </Button>
        ))}
        <span className="spacer" />
        {step > 0 && (
          <Button onClick={() => onStep(step - 1)}>
            {locale === 'fa' ? '→' : '←'} {t('journey.back')}
          </Button>
        )}
        {!isLast ? (
          <Button variant="primary" onClick={() => onStep(step + 1)} data-testid="journey-next">
            {t('journey.next')} {locale === 'fa' ? '←' : '→'}
          </Button>
        ) : (
          <Button variant="primary" onClick={onDismiss} data-testid="journey-finish">
            {t('journey.done')}
          </Button>
        )}
      </div>
    </section>
  );
}
