import { bus } from '@core/EventBus';

/**
 * Barra flotente minimalista (play/pause, siguiente, abrir settings).
 * Sólo emite eventos al bus — no conoce al Player ni al Renderer.
 */
export class Toolbar {
  private root: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
    this.render();
  }

  private render(): void {
    this.root.innerHTML = `
      <div class="toolbar">
        <button class="toolbar__btn" data-action="prev" title="Anterior">⏮</button>
        <button class="toolbar__btn" data-action="toggle" title="Pausar/Reanudar">⏯</button>
        <button class="toolbar__btn" data-action="next" title="Siguiente">⏭</button>
        <button class="toolbar__btn" data-action="settings" title="Ajustes">⚙</button>
      </div>
    `;

    this.root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bus.emit('toolbar:action', btn.dataset.action);
      });
    });
  }
}
