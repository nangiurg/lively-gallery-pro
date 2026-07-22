type Listener<T = unknown> = (payload: T) => void;

/**
 * Bus de eventos simple para desacoplar Player, Renderer, Effects y UI.
 * Ningún módulo debe importar directamente a otro para comunicarse;
 * todos hablan a través de este bus.
 */
export class EventBus {
  private listeners = new Map<string, Set<Listener<unknown>>>();

  on<T = unknown>(event: string, listener: Listener<T>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(listener as Listener<unknown>);
    return () => this.off(event, listener);
  }

  off<T = unknown>(event: string, listener: Listener<T>): void {
    this.listeners.get(event)?.delete(listener as Listener<unknown>);
  }

  emit<T = unknown>(event: string, payload?: T): void {
    this.listeners.get(event)?.forEach((listener) => listener(payload));
  }

  clear(): void {
    this.listeners.clear();
  }
}

// Instancia única compartida por toda la app.
export const bus = new EventBus();
