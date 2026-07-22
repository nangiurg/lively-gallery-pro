import { MediaItem } from '@models/media';
import { AppearanceSettings } from '@models/settings';
import { Effect } from '@effects/Effect';
import { Logger } from './Logger';

/**
 * Dueño del <canvas> de efectos y de las dos capas de media
 * (actual / siguiente) que se cruzan en fade. El precacheo de la
 * siguiente imagen o video vive acá, así el Player nunca tiene que
 * preocuparse por pantallas negras.
 */
export class Renderer {
  private root: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private layerA: HTMLImageElement | HTMLVideoElement | null = null;
  private layerB: HTMLImageElement | HTMLVideoElement | null = null;
  private activeLayer: 'A' | 'B' = 'A';
  private effects: Effect[] = [];
  private rafId = 0;
  private lastFrameTime = 0;
  private preloadCache = new Map<string, HTMLImageElement | HTMLVideoElement>();

  constructor(root: HTMLElement, canvas: HTMLCanvasElement) {
    this.root = root;
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('No se pudo obtener el contexto 2D del canvas');
    this.ctx = ctx;
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  registerEffects(effects: Effect[]): void {
    this.effects = effects;
    this.effects.forEach((fx) => fx.resize(this.canvas.width, this.canvas.height));
  }

  private handleResize(): void {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.effects.forEach((fx) => fx.resize(this.canvas.width, this.canvas.height));
  }

  /** Precarga un item en memoria sin mostrarlo todavía. */
  async preload(item: MediaItem): Promise<void> {
    if (this.preloadCache.has(item.id)) return;

    await new Promise<void>((resolve) => {
      if (item.kind === 'image') {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => {
          Logger.warn('No se pudo precargar imagen', item.path);
          resolve();
        };
        img.src = item.path;
        this.preloadCache.set(item.id, img);
      } else {
        const video = document.createElement('video');
        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.oncanplaythrough = () => resolve();
        video.onerror = () => {
          Logger.warn('No se pudo precargar video', item.path);
          resolve();
        };
        video.src = item.path;
        this.preloadCache.set(item.id, video);
      }
    });
  }

  /** Muestra un item (ya precargado idealmente) con crossfade a la capa inactiva. */
  show(item: MediaItem): void {
    const cached = this.preloadCache.get(item.id);
    const el = cached ?? this.createElement(item);
    el.classList.add('media-layer');

    const incoming = this.activeLayer === 'A' ? 'B' : 'A';
    const outgoingEl = this.activeLayer === 'A' ? this.layerA : this.layerB;

    if (incoming === 'A') this.layerA = el;
    else this.layerB = el;

    this.root.appendChild(el);
    requestAnimationFrame(() => el.classList.add('media-layer--visible'));

    if (el instanceof HTMLVideoElement) {
      el.play().catch(() => Logger.warn('Autoplay de video bloqueado'));
    }

    window.setTimeout(() => {
      outgoingEl?.remove();
    }, 800); // duración del fade, ver animations.css

    this.activeLayer = incoming;
    this.preloadCache.delete(item.id);
  }

  private createElement(item: MediaItem): HTMLImageElement | HTMLVideoElement {
    if (item.kind === 'image') {
      const img = new Image();
      img.src = item.path;
      return img;
    }
    const video = document.createElement('video');
    video.src = item.path;
    video.muted = true;
    video.loop = false;
    video.playsInline = true;
    return video;
  }

  applyAppearance(settings: AppearanceSettings): void {
    const filter =
      `blur(${settings.blur}px) ` +
      `brightness(${settings.brightness}%) ` +
      `contrast(${settings.contrast}%) ` +
      `saturate(${settings.saturation}%) ` +
      `hue-rotate(${settings.hue}deg)`;
    this.root.style.filter = filter;

    const overlay = document.getElementById('overlay');
    if (overlay) {
      overlay.style.backgroundColor = settings.overlayColor;
      overlay.style.opacity = String(settings.overlayOpacity / 100);
    }
  }

  start(): void {
    this.lastFrameTime = performance.now();
    const loop = (time: number) => {
      const delta = time - this.lastFrameTime;
      this.lastFrameTime = time;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      for (const fx of this.effects) {
        if (!fx.enabled) continue;
        fx.update(delta);
        fx.draw();
      }

      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop(): void {
    cancelAnimationFrame(this.rafId);
  }
}
