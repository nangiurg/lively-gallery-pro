/**
 * Placeholder del dialogo de ajustes para modo debug (fuera de Lively).
 * TODO: formulario que refleje los grupos definidos en public/manifest.json.
 */
export class SettingsDialog {
  private root: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
  }

  open(): void {
    this.root.classList.add('settings-dialog--open');
  }

  close(): void {
    this.root.classList.remove('settings-dialog--open');
  }
}
