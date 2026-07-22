/**
 * Toasts simples para feedback (ej: "no se encontraron medios").
 * Sin dependencias externas — un div que aparece y se autodestruye.
 */
export class Notifications {
  private root: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  show(message: string, timeoutMs = 3000): void {
    const el = document.createElement('div');
    el.className = 'notification';
    el.textContent = message;
    this.root.appendChild(el);

    requestAnimationFrame(() => el.classList.add('notification--visible'));

    window.setTimeout(() => {
      el.classList.remove('notification--visible');
      window.setTimeout(() => el.remove(), 300);
    }, timeoutMs);
  }
}
