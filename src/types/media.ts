export type MediaKind = 'image' | 'video';

export interface MediaItem {
  id: string;
  path: string;
  kind: MediaKind;
}
