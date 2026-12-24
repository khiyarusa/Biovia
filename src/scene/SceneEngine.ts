import * as THREE from 'three';
import {
  buildBodyScene,
  defaultViewState,
  type BodySceneResult,
  type BodyViewState,
} from '@/scene/bodyModel';
import {
  focusCamera,
  cameraPosition,
  createCameraRig,
  orbitCamera,
  panCamera,
  zoomCamera,
  type SphericalCamera,
} from '@/scene/cameraRig';
import { createLightShafts, exposureFor, lightingFor, type LightingConfig } from '@/scene/lighting';
import { createEnvProbeTexture, postChainFor } from '@/scene/post';
import { shouldPauseFrame } from '@/scene/particles';
import {
  QUALITY_PRESETS,
  evaluateGovernor,
  nextLowerTier,
  type QualityTier,
} from '@/features/quality/quality';

export interface SceneStats {
  triangles: number;
  drawCalls: number;
  fps: number;
  tier: QualityTier;
}

export interface ProjectedLabel {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

export interface SceneEngineOptions {
  tier: QualityTier;
  manualTier: boolean;
  preferWebGPU?: boolean;
  postEffects?: boolean;
  reduceMotion?: boolean;
  onSelect: (id: string) => void;
  onLabels: (labels: ProjectedLabel[]) => void;
  onTier: (tier: QualityTier) => void;
  onError: (message: string) => void;
}

interface PostBundle {
  composer: import('three/addons/postprocessing/EffectComposer.js').EffectComposer;
  bokeh: import('three/addons/postprocessing/BokehPass.js').BokehPass | null;
  bloom: import('three/addons/postprocessing/UnrealBloomPass.js').UnrealBloomPass;
  fxaa: import('three/addons/postprocessing/ShaderPass.js').ShaderPass;
  grade: import('three/addons/postprocessing/ShaderPass.js').ShaderPass;
}

export class SceneEngine {
  private renderer: THREE.WebGLRenderer | null = null;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(42, 1, 0.05, 100);
  private rig: SphericalCamera = createCameraRig();
  private body: BodySceneResult | null = null;
  private viewState: BodyViewState = defaultViewState();
  private clipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0.6);
  private post: PostBundle | null = null;
  private raycaster = new THREE.Raycaster();
  private clock = new THREE.Clock();
  private raf = 0;
  private disposed = false;
  private tier: QualityTier;
  private manualTier: boolean;
  private frameWindow: number[] = [];
  private goodWindows = 0;
  private lastGovernorCheck = 0;
  private pointer = { down: false, moved: false, x: 0, y: 0, lastX: 0, lastY: 0 };
  private activePointers = new Map<number, { x: number; y: number }>();
  private pinchDistance = 0;
  private resizeObserver: ResizeObserver | null = null;
  private opts: SceneEngineOptions;
  private canvas: HTMLCanvasElement;
  private boundHandlers: Array<() => void> = [];
  private stats: SceneStats;
  private shafts: ReturnType<typeof createLightShafts> | null = null;
  private envProbe: THREE.DataTexture | null = null;
  private postEnabled = true;
  private calmMotion = false;
  private canvasVisible = true;
  private intersectionObserver: IntersectionObserver | null = null;
  private postTime = 0;
  private lightCfg: LightingConfig;
  private fpsFrames = 0;
  private fpsSince = 0;

  constructor(canvas: HTMLCanvasElement, opts: SceneEngineOptions) {
    this.canvas = canvas;
    this.opts = opts;
    this.tier = opts.tier;
    this.manualTier = opts.manualTier;
    this.lightCfg = lightingFor(opts.tier);
    this.postEnabled = opts.postEffects ?? true;
    this.calmMotion = opts.reduceMotion ?? false;
    this.stats = { triangles: 0, drawCalls: 0, fps: 0, tier: opts.tier };
  }

  getStats(): SceneStats {
    return { ...this.stats, tier: this.tier };
  }

  async init(): Promise<void> {
    try {
      const renderer = await this.createRenderer();
      if (this.disposed) {
        renderer.dispose();
        return;
      }
      this.renderer = renderer;
      this.renderer.info.autoReset = false;
      const cfg = lightingFor(this.tier);
      this.lightCfg = cfg;
      this.scene.background = new THREE.Color(cfg.background);
      this.scene.fog = new THREE.FogExp2(cfg.fogColor, cfg.fogDensity);
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = cfg.exposure;
      this.renderer.shadowMap.enabled = cfg.shadows;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const hemi = new THREE.HemisphereLight(cfg.hemiSky, cfg.hemiGround, cfg.hemiIntensity);
      const key = new THREE.DirectionalLight(cfg.keyColor, cfg.keyIntensity);
      key.position.set(...cfg.keyPosition);
      key.castShadow = cfg.shadows;
      if (cfg.shadows) {
        key.shadow.mapSize.set(cfg.shadowMapSize, cfg.shadowMapSize);
        key.shadow.bias = -0.0015;
        key.shadow.radius = 3;
      }
      const fill = new THREE.DirectionalLight(cfg.fillColor, cfg.fillIntensity);
      fill.position.set(...cfg.fillPosition);
      const rim = new THREE.DirectionalLight(cfg.rimColor, cfg.rimIntensity);
      rim.position.set(...cfg.rimPosition);
      this.scene.add(hemi, key, fill, rim);
      if (cfg.shafts) {
        this.shafts = createLightShafts(cfg.shaftOpacity);
        this.scene.add(this.shafts.group);
      }

      if (QUALITY_PRESETS[this.tier].envMap) {
        this.envProbe = createEnvProbeTexture();
        this.scene.environment = this.envProbe;
        this.scene.environmentIntensity = 0.55;
      }
      this.body = buildBodyScene(this.tier);
      this.body.setViewState(this.viewState);
      this.scene.add(this.body.group);

      await this.setupPost();
      this.resize();
      this.attachEvents();
      this.applyCamera();
      this.opts.onTier(this.tier);
      this.clock.start();
      this.loop();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown renderer error';
      this.opts.onError(message);
    }
  }

  private async createRenderer(): Promise<THREE.WebGLRenderer> {
    const preferWebGPU =
      typeof navigator !== 'undefined' &&
      'gpu' in navigator &&
      window.localStorage.getItem('biovia:prefer-webgpu') === '1';
    if (preferWebGPU) {
      try {
        const mod = await import('three/webgpu');
        const gpu = new mod.WebGPURenderer({ canvas: this.canvas, antialias: true });
        await gpu.init();
        return gpu as unknown as THREE.WebGLRenderer;
      } catch {
        // Graceful fallback to WebGL2.
      }
    }
    const renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: QUALITY_PRESETS[this.tier].antialias,
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    return renderer;
  }

  private async setupPost(): Promise<void> {
    if (!this.renderer || this.renderer.constructor.name.includes('WebGPU')) return;
    const [
      { EffectComposer },
      { RenderPass },
      { BokehPass },
      { UnrealBloomPass },
      { ShaderPass },
      { FXAAShader },
    ] = await Promise.all([
      import('three/addons/postprocessing/EffectComposer.js'),
      import('three/addons/postprocessing/RenderPass.js'),
      import('three/addons/postprocessing/BokehPass.js'),
      import('three/addons/postprocessing/UnrealBloomPass.js'),
      import('three/addons/postprocessing/ShaderPass.js'),
      import('three/addons/shaders/FXAAShader.js'),
    ]);
    const composer = new EffectComposer(this.renderer);
    composer.addPass(new RenderPass(this.scene, this.camera));
    const bokeh = new BokehPass(this.scene, this.camera, {
      focus: 6.5,
      aperture: 0.00035,
      maxblur: 0.006,
    });
    composer.addPass(bokeh);
    const bloom = new UnrealBloomPass(new THREE.Vector2(1280, 800), 0.42, 0.6, 1.1);
    composer.addPass(bloom);
    const fxaa = new ShaderPass(FXAAShader);
    composer.addPass(fxaa);
    const GradeShader = {
      uniforms: {
        tDiffuse: { value: null },
        strength: { value: 0.32 },
        grain: { value: 0.035 },
        time: { value: 0 },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float strength; uniform float grain; uniform float time; varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p + time, vec2(12.9898, 78.233))) * 43758.5453); }
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 q = vUv - 0.5; float v = smoothstep(0.85, 0.25, length(q)); c.rgb *= mix(1.0, v, strength); c.rgb += (hash(vUv * 420.0) - 0.5) * grain; gl_FragColor = c; }`,
    };
    const grade = new ShaderPass(GradeShader);
    composer.addPass(grade);
    this.post = { composer, bokeh, bloom, fxaa, grade };
    this.applyPostFlags();
  }

  private applyPostFlags(): void {
    if (!this.post) return;
    const flags = postChainFor(this.tier, this.postEnabled);
    if (this.post.bokeh) this.post.bokeh.enabled = flags.dof;
    this.post.bloom.enabled = flags.bloom;
    this.post.fxaa.enabled = flags.fxaa;
    this.post.grade.enabled = flags.vignette || flags.grain;
    const uniforms = this.post.grade.material.uniforms as Record<
      string,
      { value: number } | undefined
    >;
    if (uniforms.strength) uniforms.strength.value = flags.vignette ? 0.32 : 0;
    if (uniforms.grain) uniforms.grain.value = flags.grain ? 0.035 : 0;
    this.post.composer.renderToScreen = true;
    this.post.composer.passes.forEach((pass) => {
      if (pass === this.post?.bokeh) pass.enabled = flags.dof;
    });
  }

  setPostEffects(enabled: boolean): void {
    this.postEnabled = enabled;
    this.applyPostFlags();
  }

  setCalmMotion(calm: boolean): void {
    this.calmMotion = calm;
  }

  setTier(tier: QualityTier, manual = false): void {
    this.tier = tier;
    this.manualTier = manual;
    this.applyPostFlags();
    if (this.renderer)
      this.renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, QUALITY_PRESETS[tier].pixelRatioCap),
      );
    this.opts.onTier(tier);
  }

  private resize(): void {
    if (!this.renderer) return;
    const parent = this.canvas.parentElement;
    const width = Math.max(320, parent?.clientWidth ?? window.innerWidth);
    const height = Math.max(360, parent?.clientHeight ?? window.innerHeight);
    const cap = Math.min(window.devicePixelRatio || 1, QUALITY_PRESETS[this.tier].pixelRatioCap);
    this.renderer.setPixelRatio(cap);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    if (this.post) {
      this.post.composer.setSize(width, height);
      this.post.bloom.resolution.set(width / 2, height / 2);
      const resolution = this.post.fxaa.material.uniforms['resolution'];
      resolution?.value.set(1 / (width * cap), 1 / (height * cap));
    }
  }

  private applyCamera(): void {
    const [x, y, z] = cameraPosition(this.rig);
    this.camera.position.set(x, y, z);
    this.camera.lookAt(...this.rig.target);
    if (this.renderer) {
      const exposure = exposureFor(this.lightCfg, this.rig.radius);
      this.renderer.toneMappingExposure = exposure;
    }
  }

  private attachEvents(): void {
    const onPointerDown = (e: PointerEvent) => {
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.activePointers.size === 2) {
        const [a, b] = [...this.activePointers.values()];
        this.pinchDistance = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      }
      this.pointer.down = true;
      this.pointer.moved = false;
      this.pointer.x = e.clientX;
      this.pointer.y = e.clientY;
      this.pointer.lastX = e.clientX;
      this.pointer.lastY = e.clientY;
      this.canvas.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!this.pointer.down) return;
      if (this.activePointers.has(e.pointerId))
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.activePointers.size >= 2) {
        const [a, b] = [...this.activePointers.values()];
        const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
        if (this.pinchDistance > 0 && dist > 0) {
          this.rig = zoomCamera(this.rig, this.pinchDistance / dist);
          this.applyCamera();
        }
        this.pinchDistance = dist;
        this.pointer.moved = true;
        return;
      }
      const dx = e.clientX - this.pointer.lastX;
      const dy = e.clientY - this.pointer.lastY;
      if (Math.hypot(e.clientX - this.pointer.x, e.clientY - this.pointer.y) > 5)
        this.pointer.moved = true;
      this.pointer.lastX = e.clientX;
      this.pointer.lastY = e.clientY;
      if (e.shiftKey) this.rig = panCamera(this.rig, -dx * 0.003, dy * 0.003);
      else this.rig = orbitCamera(this.rig, -dx * 0.008, -dy * 0.006);
      this.applyCamera();
    };
    const onPointerUp = (e: PointerEvent) => {
      if (this.pointer.down && !this.pointer.moved && this.activePointers.size <= 1)
        this.pick(e.clientX, e.clientY);
      this.activePointers.delete(e.pointerId);
      this.pinchDistance = 0;
      this.pointer.down = this.activePointers.size > 0;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      this.rig = zoomCamera(this.rig, e.deltaY > 0 ? 1.08 : 0.92);
      this.applyCamera();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') this.rig = orbitCamera(this.rig, 0.12, 0);
      else if (e.key === 'ArrowRight') this.rig = orbitCamera(this.rig, -0.12, 0);
      else if (e.key === 'ArrowUp') this.rig = orbitCamera(this.rig, 0, -0.09);
      else if (e.key === 'ArrowDown') this.rig = orbitCamera(this.rig, 0, 0.09);
      else if (e.key === '+' || e.key === '=') this.rig = zoomCamera(this.rig, 0.9);
      else if (e.key === '-') this.rig = zoomCamera(this.rig, 1.1);
      else return;
      e.preventDefault();
      this.applyCamera();
    };
    const onVisibility = () => {
      if (!document.hidden) this.clock.getDelta();
    };

    this.canvas.addEventListener('pointerdown', onPointerDown);
    this.canvas.addEventListener('pointermove', onPointerMove);
    this.canvas.addEventListener('pointerup', onPointerUp);
    this.canvas.addEventListener('pointercancel', onPointerUp);
    this.canvas.addEventListener('wheel', onWheel, { passive: false });
    this.canvas.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', onVisibility);
    this.boundHandlers.push(
      () => this.canvas.removeEventListener('pointerdown', onPointerDown),
      () => this.canvas.removeEventListener('pointermove', onPointerMove),
      () => this.canvas.removeEventListener('pointerup', onPointerUp),
      () => this.canvas.removeEventListener('pointercancel', onPointerUp),
      () => this.canvas.removeEventListener('wheel', onWheel),
      () => this.canvas.removeEventListener('keydown', onKeyDown),
      () => document.removeEventListener('visibilitychange', onVisibility),
    );
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      if (this.canvas.parentElement) this.resizeObserver.observe(this.canvas.parentElement);
    }
    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver((entries) => {
        const entry = entries[0];
        this.canvasVisible = entry ? entry.isIntersecting : true;
      });
      this.intersectionObserver.observe(this.canvas);
    }
  }

  private pick(clientX: number, clientY: number): void {
    if (!this.body) return;
    const rect = this.canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hits = this.raycaster.intersectObjects(this.body.pickables, false);
    for (const hit of hits) {
      const id = hit.object.userData.entityId;
      if (typeof id !== 'string') continue;
      const entry = this.body.parts.get(id);
      if (entry && ((entry.lod && !entry.lod.visible) || (!entry.lod && !entry.mesh.visible)))
        continue;
      if (entry && entry.material.opacity < 0.15) continue;
      this.opts.onSelect(id);
      return;
    }
  }

  focusEntity(id: string): void {
    if (!this.body) return;
    const pos = this.body.focusTarget(id);
    if (!pos) return;
    this.rig = focusCamera(this.rig, [pos.x, pos.y, pos.z], 2.1);
    this.applyCamera();
  }

  setViewState(patch: Partial<BodyViewState>): void {
    this.viewState = { ...this.viewState, ...patch };
    this.body?.setViewState(this.viewState);
  }

  getViewState(): BodyViewState {
    return { ...this.viewState };
  }

  setSlice(enabled: boolean, position: number): void {
    const x = 0.6 - position * 1.2;
    this.clipPlane.constant = -x;
    if (this.renderer && !this.renderer.constructor.name.includes('WebGPU')) {
      this.renderer.clippingPlanes = enabled ? [this.clipPlane] : [];
    }
  }

  private projectLabels(): ProjectedLabel[] {
    if (!this.body) return [];
    const rect = this.canvas.getBoundingClientRect();
    const out: ProjectedLabel[] = [];
    for (const [id, entry] of this.body.parts) {
      const { item, mesh, lod, material } = entry;
      const visibleByFilter =
        this.viewState.system === 'all'
          ? item.layer === 'organs'
          : item.systems.includes(this.viewState.system) || item.layer === 'organs';
      if (!visibleByFilter || material.opacity < 0.15) continue;
      if ((lod && !lod.visible) || (!lod && !mesh.visible)) continue;
      const v = mesh.getWorldPosition(new THREE.Vector3()).project(this.camera);
      const visible = v.z < 1 && v.x > -1.05 && v.x < 1.05 && v.y > -1.05 && v.y < 1.05;
      out.push({
        id,
        x: (v.x * 0.5 + 0.5) * rect.width,
        y: (-v.y * 0.5 + 0.5) * rect.height,
        visible,
      });
    }
    return out;
  }

  private loop = (): void => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const delta = Math.min(this.clock.getDelta(), 0.05);
    if (shouldPauseFrame(document.hidden, this.canvasVisible)) return;
    const elapsed = this.clock.elapsedTime;
    if (this.body) this.body.update(elapsed, this.tier, this.calmMotion);
    if (!this.calmMotion) this.shafts?.update(elapsed);
    if (this.post) {
      if (!this.calmMotion) this.postTime += delta;
      const timeUniform = this.post.grade.material.uniforms['time'];
      if (timeUniform) timeUniform.value = this.postTime;
    }
    this.opts.onLabels(this.projectLabels());

    if (!document.hidden) {
      const now = performance.now();
      this.frameWindow.push(delta * 1000);
      if (this.frameWindow.length > 40) this.frameWindow.shift();
      if (
        !this.manualTier &&
        now - this.lastGovernorCheck > 1000 &&
        this.frameWindow.length >= 20
      ) {
        this.lastGovernorCheck = now;
        const avg = this.frameWindow.reduce((a, b) => a + b, 0) / this.frameWindow.length;
        const result = evaluateGovernor(this.tier, avg, this.goodWindows);
        this.goodWindows = result.goodWindows;
        if (result.tier !== this.tier && result.tier !== 'ultra') {
          this.tier = result.tier;
          this.resize();
          this.applyPostFlags();
          this.opts.onTier(this.tier);
        } else if (
          avg > (1000 / QUALITY_PRESETS[this.tier].targetFps) * 1.4 &&
          this.tier !== 'potato'
        ) {
          this.tier = nextLowerTier(this.tier);
          this.resize();
          this.applyPostFlags();
          this.opts.onTier(this.tier);
        }
      }
      this.render();
      this.fpsFrames++;
      const sampleNow = performance.now();
      if (this.fpsSince === 0) this.fpsSince = sampleNow;
      if (sampleNow - this.fpsSince >= 500) {
        this.stats = {
          triangles: this.renderer?.info.render.triangles ?? 0,
          drawCalls: this.renderer?.info.render.calls ?? 0,
          fps: Math.round((this.fpsFrames * 1000) / (sampleNow - this.fpsSince)),
          tier: this.tier,
        };
        this.fpsFrames = 0;
        this.fpsSince = sampleNow;
      }
    }
  };

  private render(): void {
    if (!this.renderer) return;
    const flags = postChainFor(this.tier, this.postEnabled);
    const usePost =
      this.post &&
      (flags.bloom || flags.fxaa || flags.vignette || flags.dof || flags.grain) &&
      !this.renderer.constructor.name.includes('WebGPU');
    this.renderer.info.reset();
    if (usePost && this.post) this.post.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    for (const off of this.boundHandlers) off();
    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.post?.composer.dispose();
    this.shafts?.dispose();
    this.envProbe?.dispose();
    this.body?.dispose();
    this.renderer?.dispose();
    this.scene.clear();
  }
}
