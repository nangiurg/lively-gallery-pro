/**
 * Contrato que debe cumplir cualquier efecto (Rain, Snow, Sun, etc).
 * El Renderer sólo conoce esta interfaz — nunca una clase concreta —
 * así que agregar un efecto nuevo nunca requiere tocar el Renderer.
 */
export abstract class Effect {
  protected ctx: CanvasRenderingContext2D;
  protected width = 0;
  protected height = 0;
  enabled = false;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
  }

  /** Recibe el patch de configuración específico del efecto. */
  abstract configure(settings: Record<string, number | boolean>): void;

  /** Se llama una vez por frame cuando enabled === true. deltaMs = ms desde el frame anterior. */
  abstract update(deltaMs: number): void;

  /** Dibuja el estado actual del efecto sobre el canvas. */
  abstract draw(): void;
}
