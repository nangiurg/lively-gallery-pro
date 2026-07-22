import { bus } from './EventBus';
import { Storage } from './Storage';
import { AppSettings, DEFAULT_SETTINGS } from '@models/settings';

const STORAGE_KEY = 'settings';

/**
 * Fuente de verdad única para la configuración de la app.
 * Lively llama a `window.livelyPropertyListener` cuando el usuario
 * cambia algo desde el panel de personalización; ese listener
 * termina llamando a `Settings.update()`.
 */
export class Settings {
  private storage = new Storage();
  private current: AppSettings;

  constructor() {
    this.current = this.storage.get<AppSettings>(STORAGE_KEY, DEFAULT_SETTINGS);
  }

  get(): AppSettings {
    return this.current;
  }

  update<K extends keyof AppSettings>(section: K, patch: Partial<AppSettings[K]>): void {
    this.current = {
      ...this.current,
      [section]: { ...this.current[section], ...patch },
    };
    this.storage.set(STORAGE_KEY, this.current);
    bus.emit('settings:changed', { section, settings: this.current });
  }

  reset(): void {
    this.current = DEFAULT_SETTINGS;
    this.storage.set(STORAGE_KEY, this.current);
    bus.emit('settings:changed', { section: null, settings: this.current });
  }
}

export const settings = new Settings();
