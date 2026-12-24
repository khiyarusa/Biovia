import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings, updateSettings } from '@/features/settings/useSettings';
import { Button, Panel, Toggle } from '@/design/components';
import type { QualityTier } from '@/features/quality/quality';

const qualities: ('auto' | QualityTier)[] = ['auto', 'ultra', 'high', 'medium', 'low', 'potato'];

export function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { t, setLocale } = useI18n();
  const s = useSettings();
  const [storageWarning, setStorageWarning] = useState(false);
  const set = (patch: Parameters<typeof updateSettings>[0]) => {
    const ok = updateSettings(patch);
    setStorageWarning(!ok);
    if (patch.language) setLocale(patch.language);
  };
  return (
    <Panel title={t('settings.title')} onClose={onClose} closeLabel={t('settings.close')}>
      <div className="field">
        <label htmlFor="set-theme">{t('settings.theme')}</label>
        <select
          id="set-theme"
          value={s.theme}
          onChange={(e) => set({ theme: e.target.value as 'light' | 'dark' })}
        >
          <option value="light">{t('settings.theme.light')}</option>
          <option value="dark">{t('settings.theme.dark')}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="set-density">{t('settings.density')}</label>
        <select
          id="set-density"
          value={s.density}
          onChange={(e) => set({ density: e.target.value as 'comfortable' | 'compact' })}
        >
          <option value="comfortable">{t('settings.density.comfortable')}</option>
          <option value="compact">{t('settings.density.compact')}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="set-lang">{t('settings.language')}</label>
        <select
          id="set-lang"
          value={s.language}
          onChange={(e) => set({ language: e.target.value as 'fa' | 'en' })}
        >
          <option value="en">{t('settings.language.en')}</option>
          <option value="fa">{t('settings.language.fa')}</option>
        </select>
      </div>
      <Toggle
        label={t('settings.reduceMotion')}
        checked={s.reduceMotion}
        onChange={(v) => set({ reduceMotion: v })}
      />
      <Toggle
        label={t('settings.highContrast')}
        checked={s.highContrast}
        onChange={(v) => set({ highContrast: v })}
      />
      <Toggle
        label={t('settings.largeText')}
        checked={s.largeText}
        onChange={(v) => set({ largeText: v })}
      />
      <Toggle
        label={t('settings.colorblindSafe')}
        checked={s.colorblindSafe}
        onChange={(v) => set({ colorblindSafe: v })}
      />
      <Toggle
        label={t('settings.postEffects')}
        checked={s.postEffects}
        onChange={(v) => set({ postEffects: v })}
      />
      <Toggle
        label={t('settings.persianNumerals')}
        checked={s.persianNumerals}
        onChange={(v) => set({ persianNumerals: v })}
      />
      <div className="field">
        <label htmlFor="set-quality">{t('settings.quality')}</label>
        <select
          id="set-quality"
          value={s.quality}
          onChange={(e) => set({ quality: e.target.value as typeof s.quality })}
        >
          {qualities.map((q) => (
            <option key={q} value={q}>
              {t(`settings.quality.${q}` as Parameters<typeof t>[0])}
            </option>
          ))}
        </select>
      </div>
      {storageWarning && (
        <p className="banner" role="alert">
          {t('settings.storageWarning')}
        </p>
      )}
      <div className="row" style={{ marginBlockStart: '1rem' }}>
        <Button variant="primary" onClick={onClose}>
          {t('settings.close')}
        </Button>
      </div>
    </Panel>
  );
}
