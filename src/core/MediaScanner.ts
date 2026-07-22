import { MediaItem, MediaKind } from '@models/media';

const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp']);
const VIDEO_EXT = new Set(['mp4', 'webm', 'ogg', 'mov', 'mkv']);

function extensionOf(path: string): string {
  return path.split('.').pop()?.toLowerCase() ?? '';
}

function kindOf(path: string): MediaKind | null {
  const ext = extensionOf(path);
  if (IMAGE_EXT.has(ext)) return 'image';
  if (VIDEO_EXT.has(ext)) return 'video';
  return null;
}

/**
 * Convierte una lista cruda de rutas de archivo (obtenidas por Lively
 * o elegidas manualmente por el usuario) en MediaItem tipados,
 * descartando lo que no sea imagen o video reconocido.
 */
export class MediaScanner {
  scan(paths: string[]): MediaItem[] {
    const items: MediaItem[] = [];

    paths.forEach((path, index) => {
      const kind = kindOf(path);
      if (!kind) return;
      items.push({ id: `media-${index}-${Date.now()}`, path, kind });
    });

    return items;
  }
}
