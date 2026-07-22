/**
 * Placeholder del panel lateral de ajustes rápidos (fuera de Lively,
 * por ejemplo si esto corriera standalone en un navegador para debug).
 * En Lively los controles reales viven en manifest.json y el panel
 * nativo de la app; esto es un espejo opcional dentro de la propia
 * página para desarrollo.
 */
export class Sidebar {
  private root: HTMLElement;
  private open = false;

  constructor(root: HTMLElement) {
    this.root = root;
    this.root.classList.add('sidebar');
  }

  toggle(): void {
    this.open = !this.open;
    this.root.classList.toggle('sidebar--open', this.open);
  }
}
