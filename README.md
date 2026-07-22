# Lively Gallery Pro

Motor de wallpapers modular para [Lively Wallpaper](https://www.rocksdanister.com/lively/). No es "un wallpaper": el reproductor es el núcleo, y los efectos, la UI y las futuras funciones son módulos independientes.

## Arquitectura

```
Player → Renderer → Effect Manager (canvas) → UI
```

Cada capa habla con las demás únicamente a través de `core/EventBus.ts`. Ningún módulo importa directamente la implementación interna de otro, así que agregar un efecto nuevo no requiere tocar el resto del código.

```
src/
├── core/      → Player, MediaLibrary, MediaScanner, Settings, Renderer, Storage, Logger, EventBus
├── effects/   → Un archivo por efecto (Rain, Snow, Fog, Sun, Stars, Leaves, Fireflies, Bloom)
├── ui/        → Toolbar, Sidebar, SettingsDialog, Notifications
├── css/       → app, sidebar, toolbar, effects, animations
└── main.ts    → composition root: arma todo y conecta con Lively
```

## Stack

- TypeScript + Vite (sin React/Vue/Angular/Electron)
- Canvas 2D para partículas; WebGL sólo donde realmente aporte
- Filtros CSS para blur/brightness/contrast en vez de reprocesar imágenes
- Web Animations API para las transiciones de la UI

Objetivo: consumo de memoria mínimo, porque esto corre todo el tiempo de fondo.

## Estado actual (bootstrap)

- [x] Estructura del proyecto y build pipeline (Vite + TS + ESLint + Prettier)
- [x] `Player` + `MediaLibrary` + `Renderer` con precarga del siguiente item (sin pantallas negras)
- [x] Sistema de efectos con contrato `Effect` y `Rain` implementado como partículas reales
- [ ] `Snow`, `Fog`, `Sun`, `Stars`, `Leaves`, `Fireflies`, `Bloom` — esqueletos listos, implementación pendiente
- [ ] Integración real con la API de Lively para listar archivos de `mediaFolder`
- [ ] UI de configuración completa (hoy vive sobre todo en `public/manifest.json`, que Lively renderiza nativamente)

## Desarrollo

```bash
npm install
npm run dev       # servidor de desarrollo con hot reload
npm run build     # build de producción -> dist/
npm run lint       # ESLint
npm run format     # Prettier
```

## Instalar en Lively

1. `npm run build`
2. Copiar el contenido de `dist/` junto con `public/livelyInfo.json` a una carpeta.
3. En Lively Wallpaper: **Agregar wallpaper → Aplicación web (carpeta)** y seleccionar esa carpeta.

El workflow `release.yml` automatiza este empaquetado al pushear un tag `vX.Y.Z`.

## Convenciones de trabajo

Cada funcionalidad va en su propia rama (`feat/player`, `feat/ui`, `feat/rain`, `feat/settings`, ...) y los commits siguen [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(player): add media playback engine
feat(ui): add floating toolbar
feat(rain): implement particle rain effect
fix(player): prevent black screen between videos
```

## Licencia

Pendiente de definir (agregar `license.txt` referenciado en `livelyInfo.json`).
