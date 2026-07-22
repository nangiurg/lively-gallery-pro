import { Effect } from './Effect';

// TODO: post-proceso de bloom. Candidato a implementarse con WebGL/shader
// en vez de Canvas 2D si el rendimiento no alcanza.
export class Bloom extends Effect {
  configure(_settings: Record<string, number | boolean>): void {
    // pendiente
  }

  update(_deltaMs: number): void {
    // pendiente
  }

  draw(): void {
    // pendiente
  }
}
