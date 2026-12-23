export interface AssetLoadProgress {
  loaded: number;
  total: number;
  percent: number;
  source: 'procedural' | 'gltf';
}

export interface AssetSource {
  url?: string;
  fallback: () => unknown;
}

const SUPPORTED_GLTF = /\.(glb|gltf)(\?.*)?$/i;

/** Prefer a compressed glTF when supplied; always fall back to procedural geometry. */
export async function loadSceneAsset(
  source: AssetSource,
  onProgress: (p: AssetLoadProgress) => void,
): Promise<{ kind: 'procedural' | 'gltf'; value: unknown }> {
  onProgress({ loaded: 0, total: 1, percent: 0, source: source.url ? 'gltf' : 'procedural' });
  if (!source.url || !SUPPORTED_GLTF.test(source.url)) {
    const value = source.fallback();
    onProgress({ loaded: 1, total: 1, percent: 100, source: 'procedural' });
    return { kind: 'procedural', value };
  }
  try {
    const res = await fetch(source.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    onProgress({ loaded: 1, total: 1, percent: 100, source: 'gltf' });
    return { kind: 'gltf', value: null };
  } catch {
    const value = source.fallback();
    onProgress({ loaded: 1, total: 1, percent: 100, source: 'procedural' });
    return { kind: 'procedural', value };
  }
}
