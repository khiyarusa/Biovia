import { useEffect, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button } from '@/design/components';
import {
  finishOnboarding,
  loadOnboarding,
  nextStep,
  prevStep,
  saveOnboarding,
  type OnboardingState,
} from '@/features/onboarding/onboarding';

export function OnboardingDialog() {
  const { t, locale } = useI18n();
  const [state, setState] = useState<OnboardingState>(() => loadOnboarding());
  const [open, setOpen] = useState(!state.completed);
  const [announce, setAnnounce] = useState('');
  const update = (next: OnboardingState) => {
    setState(next);
    saveOnboarding(next);
  };
  const stepKey = (state.step + 1) as 1 | 2 | 3;
  const title = t(`onboarding.step${stepKey}.title` as Parameters<typeof t>[0]);
  const body = t(`onboarding.step${stepKey}.body` as Parameters<typeof t>[0]);

  useEffect(() => {
    if (open) setAnnounce(`${title}. ${body}`);
  }, [open, title, body]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        update(finishOnboarding(state));
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, state]);

  if (!open) return null;
  const isRtl = locale === 'fa';
  return (
    <div className="dialog-backdrop" role="presentation">
      <div className="dialog" role="dialog" aria-modal="true" aria-label={t('onboarding.title')}>
        <h2>{t('onboarding.title')}</h2>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ inlineSize: `${((state.step + 1) / 3) * 100}%` }}
          />
        </div>
        <p className="badge">{t('onboarding.step', { current: state.step + 1, total: 3 })}</p>
        <h3 id="onboarding-title">{title}</h3>
        <p>{body}</p>
        <div className="row">
          <Button
            variant="ghost"
            onClick={() => {
              update(finishOnboarding(state));
              setOpen(false);
            }}
          >
            {t('onboarding.skip')}
          </Button>
          <span style={{ flex: 1 }} />
          <Button
            onClick={() => update(prevStep(state))}
            disabled={state.step === 0}
            aria-label={t('onboarding.back')}
          >
            {isRtl ? '→' : '←'} {t('onboarding.back')}
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              if (state.step === 2) {
                update(finishOnboarding(state));
                setOpen(false);
              } else update(nextStep(state));
            }}
          >
            {state.step === 2
              ? t('onboarding.done')
              : `${t('onboarding.next')} ${isRtl ? '←' : '→'}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
