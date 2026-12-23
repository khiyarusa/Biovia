export interface RenderCapabilities {
  webgl2: boolean;
  webgpu: boolean;
}

export function detectCapabilities(
  canvasFactory: () => HTMLCanvasElement = () => document.createElement('canvas'),
): RenderCapabilities {
  let webgl2 = false;
  try {
    const canvas = canvasFactory();
    const gl = canvas.getContext('webgl2');
    webgl2 = Boolean(gl);
    if (gl && 'getExtension' in gl) {
      const lose = (gl as WebGL2RenderingContext).getExtension('WEBGL_lose_context');
      lose?.loseContext();
    }
  } catch {
    webgl2 = false;
  }
  let webgpu = false;
  try {
    webgpu = typeof navigator !== 'undefined' && 'gpu' in navigator && Boolean(navigator.gpu);
  } catch {
    webgpu = false;
  }
  return { webgl2, webgpu };
}
