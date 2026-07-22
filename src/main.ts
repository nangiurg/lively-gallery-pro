import { Player } from '@core/Player';
import { Renderer } from '@core/Renderer';
import { MediaLibrary } from '@core/MediaLibrary';
import { MediaScanner } from '@core/MediaScanner';
import { settings } from '@core/Settings';
import { bus } from '@core/EventBus';
import { Logger } from '@core/Logger';
import { Rain } from '@effects/Rain';
import { Snow } from '@effects/Snow';
import { Sun } from '@effects/Sun';
import { Toolbar } from '@ui/Toolbar';
import { Notifications } from '@ui/Notifications';

declare global {
  interface Window {
    // Lively llama a esta función cuando el usuario cambia un control
    // definido en public/manifest.json.
    livelyPropertyListener?: (name: string, value: unknown) => void;
  }
}

async function bootstrap(): Promise<void> {
  const app = document.getElementById('app')!;
  const canvas = document.getElementById('stage') as HTMLCanvasElement;
  const uiRoot = document.getElementById('ui-root')!;

  const renderer = new Renderer(app, canvas);
  const library = new MediaLibrary();
  const scanner = new MediaScanner();
  const player = new Player(library, renderer, settings);
  const notifications = new Notifications(app);
  new Toolbar(uiRoot);

  const rain = new Rain(canvas.getContext('2d')!);
  const snow = new Snow(canvas.getContext('2d')!);
  const sun = new Sun(canvas.getContext('2d')!);
  renderer.registerEffects([rain, snow, sun]);

  const applySettingsToEffects = () => {
    const s = settings.get();

    rain.enabled = s.effects.rain.enabled;
    rain.configure(s.effects.rain as unknown as Record<string, number | boolean>);

    snow.enabled = s.effects.snow.enabled;
    snow.configure(s.effects.snow as unknown as Record<string, number | boolean>);

    sun.enabled = s.effects.sun.enabled;
    sun.configure(s.effects.sun as unknown as Record<string, number | boolean>);

    renderer.applyAppearance(s.appearance);
  };

  applySettingsToEffects();
  bus.on('settings:changed', applySettingsToEffects);

  // Puente con el panel nativo de personalización de Lively.
  window.livelyPropertyListener = (name, value) => {
    Logger.info('Propiedad cambiada desde Lively:', name, value);

    if (name === 'mediaFolder' && typeof value === 'string') {
      // TODO: Lively expone el listado de archivos de la carpeta via
      // su API de "wallpaper properties"; acá se conecta ese listado
      // con MediaScanner.scan(paths) una vez tengamos las rutas reales.
      settings.update('playback', { mediaFolder: value });
      return;
    }

    if (name.startsWith('rain')) {
      const key = name.replace('rain', '').toLowerCase() as
        | 'enabled'
        | 'intensity'
        | 'wind'
        | 'size'
        | 'opacity';
      settings.update('effects', { rain: { ...settings.get().effects.rain, [key]: value } });
      return;
    }

    // El resto de los mapeos (snow*, sun*, appearance) siguen el mismo
    // patrón y se completan a medida que se implementan los efectos.
  };

  // Placeholder de contenido mientras no hay integración real con la
  // carpeta de medios de Lively: evita pantalla en blanco en dev.
  if (library.length === 0) {
    notifications.show('Sin medios configurados todavía. Elegí una carpeta en Ajustes.');
    Logger.info('MediaScanner listo para usarse en cuanto haya rutas reales:', scanner);
  }

  await player.start();
}

bootstrap().catch((err) => Logger.error('Error al iniciar la app', err));
