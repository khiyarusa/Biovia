import { useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { Button, Panel } from '@/design/components';
import { EmptyState } from '@/design/states/States';
import type { SceneDoc } from '@/content/freeLab';
import { SceneView } from './SceneView';
import { downloadSvgAsPng, downloadText } from './exportFiles';
import { deleteScene, loadScenes, renameSavedScene, saveScenes } from './galleryStore';

function SceneCard({
  scene,
  onRename,
  onDelete,
}: {
  scene: SceneDoc;
  onRename: (name: string) => void;
  onDelete: () => void;
}) {
  const { t, locale } = useI18n();
  const ref = useRef<SVGSVGElement | null>(null);
  const [name, setName] = useState(scene.name);
  const [confirm, setConfirm] = useState(false);
  return (
    <article className="panel" data-testid={`saved-scene-${scene.id}`}>
      <SceneView scene={scene} svgRef={ref} compact />
      <label className="field">
        {t('gallery.name')}
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
      </label>
      <p className="badge">
        {scene.items.length} {t('gallery.items')}
      </p>
      <div className="row">
        <Button
          variant="primary"
          onClick={() => onRename(name)}
          data-testid={`gallery-rename-${scene.id}`}
        >
          {t('gallery.rename')}
        </Button>
        <Button
          onClick={() => {
            if (ref.current) void downloadSvgAsPng(ref.current, `${scene.name}.png`);
          }}
        >
          {t('lab.exportPng')}
        </Button>
        <Button
          onClick={() =>
            downloadText(JSON.stringify(scene, null, 2), `${scene.name || 'scene'}.json`)
          }
          data-testid={`gallery-json-${scene.id}`}
        >
          {t('lab.exportJson')}
        </Button>
        {!confirm ? (
          <Button variant="ghost" onClick={() => setConfirm(true)}>
            {t('gallery.delete')}
          </Button>
        ) : (
          <>
            <Button
              variant="danger"
              onClick={onDelete}
              data-testid={`gallery-delete-yes-${scene.id}`}
            >
              {t('gallery.deleteYes')}
            </Button>
            <Button onClick={() => setConfirm(false)}>{t('missions.resetCancel')}</Button>
          </>
        )}
      </div>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {locale === 'fa' ? scene.name : scene.name} ·{' '}
        {new Date(scene.updatedAt).toLocaleDateString()}
      </p>
    </article>
  );
}

export function Gallery() {
  const { t } = useI18n();
  const [scenes, setScenes] = useState<SceneDoc[]>(() => loadScenes().scenes);

  const commit = (next: SceneDoc[]) => {
    setScenes(next);
    saveScenes(next);
  };

  return (
    <Panel title={t('gallery.title')}>
      <p>{t('gallery.hint')}</p>
      {scenes.length === 0 ? (
        <EmptyState title={t('gallery.emptyTitle')} body={t('gallery.emptyBody')} />
      ) : (
        <div className="kit-grid" data-testid="gallery-list">
          {scenes.map((scene) => (
            <SceneCard
              key={scene.id}
              scene={scene}
              onRename={(name) => commit(renameSavedScene(scenes, scene.id, name))}
              onDelete={() => commit(deleteScene(scenes, scene.id))}
            />
          ))}
        </div>
      )}
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
        {t('gallery.note')}
      </p>
    </Panel>
  );
}
