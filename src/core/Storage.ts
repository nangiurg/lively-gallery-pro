import { Logger } from './Logger';

const NAMESPACE = 'lively-gallery-pro';

/**
 * Envoltorio sobre localStorage. Aislado en su propio módulo para que,
 * si el día de mañana pasamos a otro mecanismo de persistencia
 * (por ejemplo el sistema de propiedades nativo de Lively), sólo haya
 * que tocar este archivo.
 */
export class Storage {
  private key(name: string): string {
    return `${NAMESPACE}:${name}`;
  }

  get<T>(name: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(this.key(name));
      if (!raw) return fallback;
      return JSON.parse(raw) as T;
    } catch (err) {
      Logger.warn(`No se pudo leer "${name}" de storage`, err);
      return fallback;
    }
  }

  set<T>(name: string, value: T): void {
    try {
      localStorage.setItem(this.key(name), JSON.stringify(value));
    } catch (err) {
      Logger.warn(`No se pudo guardar "${name}" en storage`, err);
    }
  }

  remove(name: string): void {
    localStorage.removeItem(this.key(name));
  }
}
