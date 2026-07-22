import { MediaLibrary } from './MediaLibrary';
import { Renderer } from './Renderer';
import { Settings } from './Settings';
import { bus } from './EventBus';
import { Logger } from './Logger';

/**
 * Player = MediaLibrary (qué mostrar) + Renderer (cómo mostrarlo) + reloj.
 * No conoce detalles de canvas ni de filtros CSS; sólo decide cuándo
 * corresponde avanzar a la siguiente imagen/video.
 */
export class Player {
  private library: MediaLibrary;
  private renderer: Renderer;
  private settings: Settings;
  private timerId = 0;

  constructor(library: MediaLibrary, renderer: Renderer, settings: Settings) {
    this.library = library;
    this.renderer = renderer;
    this.settings = settings;
  }

  async start(): Promise<void> {
    if (this.library.length === 0) {
      Logger.warn('MediaLibrary vacía: nada para reproducir');
      return;
    }

    const first = this.library.current();
    if (first) {
      await this.renderer.preload(first);
      this.renderer.show(first);
      this.preloadNext();
    }

    this.renderer.start();
    this.scheduleNext();

    bus.on('settings:changed', ({ section }: { section: string | null }) => {
      if (section === 'playback' || section === null) this.scheduleNext(true);
    });
  }

  private preloadNext(): void {
    const next = this.library.peekNext();
    if (next) void this.renderer.preload(next);
  }

  private scheduleNext(reschedule = false): void {
    if (reschedule) window.clearTimeout(this.timerId);

    const seconds = this.settings.get().playback.slideDuration;
    this.timerId = window.setTimeout(() => {
      const next = this.library.advance();
      if (next) {
        this.renderer.show(next);
        this.preloadNext();
      }
      this.scheduleNext();
    }, seconds * 1000);
  }

  stop(): void {
    window.clearTimeout(this.timerId);
    this.renderer.stop();
  }
}
