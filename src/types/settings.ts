export interface AppearanceSettings {
  blur: number;
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  overlayColor: string;
  overlayOpacity: number;
}

export interface RainSettings {
  enabled: boolean;
  intensity: number;
  wind: number;
  size: number;
  opacity: number;
}

export interface SnowSettings {
  enabled: boolean;
  amount: number;
  wind: number;
  scale: number;
  speed: number;
}

export interface SunSettings {
  enabled: boolean;
  intensity: number;
  angle: number;
  glow: number;
}

export interface EffectsSettings {
  rain: RainSettings;
  snow: SnowSettings;
  sun: SunSettings;
}

export interface PlaybackSettings {
  slideDuration: number;
  shuffle: boolean;
  mediaFolder: string;
}

export interface AppSettings {
  appearance: AppearanceSettings;
  effects: EffectsSettings;
  playback: PlaybackSettings;
}

export const DEFAULT_SETTINGS: AppSettings = {
  appearance: {
    blur: 0,
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hue: 0,
    overlayColor: '#000000',
    overlayOpacity: 0,
  },
  effects: {
    rain: { enabled: false, intensity: 50, wind: 0, size: 3, opacity: 60 },
    snow: { enabled: false, amount: 50, wind: 0, scale: 3, speed: 3 },
    sun: { enabled: false, intensity: 50, angle: 45, glow: 50 },
  },
  playback: {
    slideDuration: 15,
    shuffle: false,
    mediaFolder: '',
  },
};
