import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import {
  Button,
  Card,
  Dialog,
  Panel,
  Progress,
  Slider,
  Tabs,
  Toast,
  Toggle,
  Tooltip,
} from '@/design/components';

export function KitGallery() {
  const { t } = useI18n();
  const [slider, setSlider] = useState(50);
  const [toggle, setToggle] = useState(true);
  const [tab, setTab] = useState<'a' | 'b'>('a');
  const [dialog, setDialog] = useState(false);
  const [toast, setToast] = useState(true);
  return (
    <main id="main-content" tabIndex={-1} className="stack" style={{ padding: 'var(--space-4)' }}>
      <h2>{t('kit.title')}</h2>
      <div className="kit-grid">
        <Card title={t('kit.buttons')}>
          <div className="row">
            <Button>{t('kit.button.default')}</Button>
            <Button variant="primary">{t('kit.button.primary')}</Button>
            <Button variant="ghost">{t('kit.button.ghost')}</Button>
            <Button variant="danger">{t('kit.button.danger')}</Button>
            <Button variant="primary" loading>
              {t('loading.label')}
            </Button>
            <Button disabled>{t('kit.button.default')}</Button>
          </div>
        </Card>
        <Card title={t('kit.panel')}>
          <Panel title={t('kit.panel')}>
            <p>{t('kit.panel.content')}</p>
          </Panel>
        </Card>
        <Card title={t('kit.controls')}>
          <div className="stack">
            <Slider label={t('kit.slider')} value={slider} min={0} max={100} onChange={setSlider} />
            <Toggle label={t('kit.toggle')} checked={toggle} onChange={setToggle} />
            <Tabs
              label={t('kit.tabs')}
              value={tab}
              onChange={setTab}
              tabs={[
                { id: 'a', label: t('kit.tabA') },
                { id: 'b', label: t('kit.tabB') },
              ]}
            />
            <Progress value={slider} label={t('kit.progress')} />
            <Tooltip label={t('kit.tooltip')}>
              <span className="badge badge-primary">{t('kit.hover')}</span>
            </Tooltip>
          </div>
        </Card>
        <Card title={t('kit.overlays')}>
          <div className="row">
            <Button onClick={() => setDialog(true)}>{t('kit.openDialog')}</Button>
            <Button onClick={() => setToast(true)}>{t('kit.showToast')}</Button>
          </div>
        </Card>
      </div>
      <Dialog
        open={dialog}
        title={t('kit.dialogTitle')}
        onClose={() => setDialog(false)}
        closeLabel={t('settings.close')}
      >
        <p>{t('kit.dialogBody')}</p>
        <Button variant="primary" onClick={() => setDialog(false)}>
          {t('settings.close')}
        </Button>
      </Dialog>
      {toast && (
        <Toast
          message={t('kit.toastMessage')}
          onDismiss={() => setToast(false)}
          dismissLabel={t('dismiss')}
        />
      )}
    </main>
  );
}
