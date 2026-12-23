import { useRef, useState } from 'react';
import { useI18n } from '@/lib/i18n';
import { useSettings } from '@/features/settings/useSettings';
import { pickInitialTier, type QualityTier } from '@/features/quality/quality';
import { Button, Panel, Slider } from '@/design/components';
import { SPAWN_ITEMS, SCENE_PRESETS, spawnById, type SceneDoc } from '@/content/freeLab';
import {
  addSceneItem,
  freelabLod,
  newScene,
  sceneFromPreset,
  removeSceneItem,
  renameScene,
  sceneCaption,
  updateSceneItem,
} from '@/sim/freelab';
import { SceneView } from './SceneView';
import { downloadSvgAsPng, downloadText } from './exportFiles';
import { loadScenes, saveScenes, upsertScene } from './galleryStore';

export function FreeLab() {
  const { t, locale } = useI18n();
  const settings = useSettings();
  const tier: QualityTier =
    settings.quality === 'auto'
      ? pickInitialTier({ prefersReducedMotion: settings.reduceMotion })
      : settings.quality;
  const lod = freelabLod(tier);
  const [scene, setScene] = useState<SceneDoc>(() => newScene('My first scene'));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const sceneRef = useRef<SVGSVGElement | null>(null);
  const shareRef = useRef<SVGSVGElement | null>(null);
  const selected = scene.items.find((i) => i.id === selectedId) ?? null;

  const updateName = (name: string) => setScene((s) => renameScene(s, name));

  const save = () => {
    const loaded = loadScenes().scenes;
    const next = upsertScene(loaded, scene);
    const ok = saveScenes(next);
    setStatus(ok ? t('lab.saved') : t('lab.saveFailed'));
  };

  const exportPng = () => {
    if (!sceneRef.current) return;
    void downloadSvgAsPng(sceneRef.current, `${scene.name || 'scene'}.png`);
  };

  const exportSharePng = () => {
    if (!shareRef.current) return;
    void downloadSvgAsPng(shareRef.current, `${scene.name || 'scene'}-card.png`);
  };

  const exportJson = () => {
    downloadText(JSON.stringify(scene, null, 2), `${scene.name || 'scene'}.json`);
  };

  const copyCaption = async () => {
    const caption = sceneCaption(scene, locale);
    try {
      await navigator.clipboard.writeText(caption);
      setStatus(t('lab.copied'));
    } catch {
      setStatus(t('lab.copyFailed'));
    }
  };

  const exportCaption = () => {
    downloadText(sceneCaption(scene, locale), `${scene.name || 'scene'}-caption.txt`, 'text/plain');
  };

  return (
    <div className="stack" data-testid="free-lab">
      <Panel title={t('lab.title')}>
        <p>{t('lab.hint')}</p>
        <label className="field">
          {t('lab.sceneName')}
          <input value={scene.name} onChange={(e) => updateName(e.target.value)} maxLength={80} />
        </label>
        <div className="row" role="group" aria-label={t('lab.spawn')}>
          {SPAWN_ITEMS.map((item) => (
            <Button
              key={item.id}
              onClick={() => {
                const next = addSceneItem(scene, item.id, lod.maxItems);
                setScene(next);
                setSelectedId(next.items.at(-1)?.id ?? selectedId);
              }}
              data-testid={`spawn-${item.id}`}
            >
              <span aria-hidden="true">{item.glyph}</span>{' '}
              {locale === 'fa' ? item.name.fa : item.name.en}
            </Button>
          ))}
        </div>
        <div className="row" role="group" aria-label={t('lab.presets')}>
          {SCENE_PRESETS.map((preset) => (
            <Button
              key={preset.id}
              onClick={() => {
                setScene(sceneFromPreset(preset));
                setSelectedId(null);
                setStatus('');
              }}
              data-testid={`preset-${preset.id}`}
            >
              {locale === 'fa' ? preset.name.fa : preset.name.en}
            </Button>
          ))}
        </div>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('lab.presetNote')}
        </p>
        <SceneView
          scene={scene}
          selectedId={selectedId}
          onSelect={setSelectedId}
          svgRef={sceneRef}
        />
        <ul aria-label={t('lab.itemList')}>
          {scene.items.map((item) => {
            const spawn = spawnById(item.type);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={selectedId === item.id}
                  onClick={() => setSelectedId(item.id)}
                >
                  {locale === 'fa' ? spawn?.name.fa : spawn?.name.en} @ {Math.round(item.x)},{' '}
                  {Math.round(item.y)}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="sr-only" data-testid="scene-mirror">
          {t('lab.mirror', { count: scene.items.length })}
        </p>
        {scene.items.length === 0 && <p className="badge">{t('lab.empty')}</p>}
        {selected && (
          <div className="state-card" data-testid="item-controls">
            <strong>
              {locale === 'fa'
                ? spawnById(selected.type)?.name.fa
                : spawnById(selected.type)?.name.en}
            </strong>
            <Slider
              label={t('lab.scale')}
              value={Math.round(selected.scale * 100)}
              min={30}
              max={300}
              step={10}
              onChange={(v) => setScene((s) => updateSceneItem(s, selected.id, { scale: v / 100 }))}
              valueText={`${Math.round(selected.scale * 100)}%`}
            />
            <Slider
              label={t('lab.x')}
              value={Math.round(selected.x)}
              min={0}
              max={100}
              onChange={(v) => setScene((s) => updateSceneItem(s, selected.id, { x: v }))}
              valueText={`${Math.round(selected.x)}`}
            />
            <Slider
              label={t('lab.y')}
              value={Math.round(selected.y)}
              min={0}
              max={100}
              onChange={(v) => setScene((s) => updateSceneItem(s, selected.id, { y: v }))}
              valueText={`${Math.round(selected.y)}`}
            />
            <label className="field">
              {t('lab.color')}
              <input
                type="color"
                value={selected.color}
                onChange={(e) =>
                  setScene((s) => updateSceneItem(s, selected.id, { color: e.target.value }))
                }
              />
            </label>
            <Button
              variant="danger"
              onClick={() => {
                setScene((s) => removeSceneItem(s, selected.id));
                setSelectedId(null);
              }}
            >
              {t('lab.remove')}
            </Button>
          </div>
        )}
        <div className="row">
          <Button variant="primary" onClick={save} data-testid="lab-save">
            {t('lab.save')}
          </Button>
          <Button onClick={exportPng} data-testid="lab-export-png">
            {t('lab.exportPng')}
          </Button>
          <Button onClick={exportJson}>{t('lab.exportJson')}</Button>
          <Button
            variant="ghost"
            onClick={() => {
              const fresh = newScene('My first scene');
              setScene(fresh);
              setSelectedId(null);
              setStatus('');
            }}
          >
            {t('lab.newScene')}
          </Button>
        </div>
        {status && (
          <p className="badge" role="status" data-testid="lab-status">
            {status}
          </p>
        )}
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('lab.note')} <span className="badge">{t('honesty.illustrative')}</span>
        </p>
      </Panel>

      <Panel title={t('lab.share.title')}>
        <p>{t('lab.share.hint')}</p>
        <svg
          ref={shareRef}
          viewBox="0 0 240 180"
          role="img"
          aria-label={t('lab.share.title')}
          style={{
            inlineSize: 'min(480px, 100%)',
            background: '#ffffff',
            borderRadius: '1rem',
            border: '1px solid var(--color-border)',
          }}
        >
          <rect width={240} height={180} fill="#f0fdf4" />
          <text x={12} y={20} fontSize={11} fill="#0f172a">
            Biovia Free Lab
          </text>
          <g transform="translate(40 18) scale(1.6)">
            {scene.items.map((item) => {
              const spawn = spawnById(item.type);
              return (
                <g key={item.id}>
                  <circle
                    cx={item.x}
                    cy={item.y}
                    r={6 * item.scale}
                    fill={item.color}
                    opacity={0.85}
                  />
                  <text x={item.x} y={item.y + 2.5} fontSize={7} textAnchor="middle">
                    {spawn?.glyph ?? '•'}
                  </text>
                </g>
              );
            })}
          </g>
          <text x={12} y={170} fontSize={9} fill="#334155">
            {scene.name}
          </text>
        </svg>
        <p data-testid="share-caption-en">{sceneCaption(scene, 'en')}</p>
        <p data-testid="share-caption-fa" dir="rtl">
          {sceneCaption(scene, 'fa')}
        </p>
        <div className="row">
          <Button variant="primary" onClick={exportSharePng} data-testid="share-png">
            {t('lab.share.png')}
          </Button>
          <Button onClick={copyCaption} data-testid="share-copy">
            {t('lab.share.copy')}
          </Button>
          <Button onClick={exportCaption}>{t('lab.share.captionFile')}</Button>
        </div>
        <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-muted)' }}>
          {t('lab.share.noSocial')}
        </p>
      </Panel>
    </div>
  );
}
