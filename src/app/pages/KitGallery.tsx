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
    <main className="stack" style={{ padding: 'var(--space-4)' }}>
      <h2>{t('kit.title')}</h2>
      <div className="kit-grid">
        <Card title="Buttons">
          <div className="row">
            <Button>Default</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </div>
        </Card>
        <Card title="Panel">
          <Panel title="Inspector">
            <p>Panel content</p>
          </Panel>
        </Card>
        <Card title="Controls">
          <div className="stack">
            <Slider label="Slider" value={slider} min={0} max={100} onChange={setSlider} />
            <Toggle label="Toggle" checked={toggle} onChange={setToggle} />
            <Tabs
              label="Tabs"
              value={tab}
              onChange={setTab}
              tabs={[
                { id: 'a', label: 'Tab A' },
                { id: 'b', label: 'Tab B' },
              ]}
            />
            <Progress value={slider} label="Progress" />
            <Tooltip label="Tooltip text">
              <span className="badge">Hover me</span>
            </Tooltip>
          </div>
        </Card>
        <Card title="Overlays">
          <div className="row">
            <Button onClick={() => setDialog(true)}>Open dialog</Button>
            <Button onClick={() => setToast(true)}>Show toast</Button>
          </div>
        </Card>
      </div>
      <Dialog
        open={dialog}
        title="Dialog title"
        onClose={() => setDialog(false)}
        closeLabel={t('settings.close')}
      >
        <p>Dialog body</p>
        <Button variant="primary" onClick={() => setDialog(false)}>
          {t('settings.close')}
        </Button>
      </Dialog>
      {toast && (
        <Toast
          message="Toast message"
          onDismiss={() => setToast(false)}
          dismissLabel={t('dismiss')}
        />
      )}
    </main>
  );
}
