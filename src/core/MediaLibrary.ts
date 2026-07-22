import { MediaItem } from '@models/media';
import { bus } from './EventBus';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Mantiene la playlist y el puntero de reproducción. No sabe nada
 * de cómo se dibuja un item en pantalla — eso es responsabilidad
 * del Renderer. Su único trabajo es decir "cuál sigue".
 */
export class MediaLibrary {
  private items: MediaItem[] = [];
  private index = 0;
  private shuffleMode = false;

  load(items: MediaItem[], shuffle = false): void {
    this.shuffleMode = shuffle;
    this.items = shuffle ? shuffleArray(items) : items;
    this.index = 0;
    bus.emit('library:loaded', { count: this.items.length });
  }

  get length(): number {
    return this.items.length;
  }

  current(): MediaItem | null {
    return this.items[this.index] ?? null;
  }

  peekNext(): MediaItem | null {
    if (this.items.length === 0) return null;
    const nextIndex = (this.index + 1) % this.items.length;
    return this.items[nextIndex];
  }

  advance(): MediaItem | null {
    if (this.items.length === 0) return null;
    this.index = (this.index + 1) % this.items.length;
    return this.current();
  }

  setShuffle(shuffle: boolean): void {
    if (shuffle === this.shuffleMode) return;
    this.shuffleMode = shuffle;
    const currentItem = this.current();
    this.items = shuffle ? shuffleArray(this.items) : this.items;
    if (currentItem) {
      this.index = Math.max(0, this.items.indexOf(currentItem));
    }
  }
}
