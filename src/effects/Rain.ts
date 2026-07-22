import { Effect } from './Effect';

interface Drop {
  x: number;
  y: number;
  length: number;
  speed: number;
}

/**
 * Lluvia como sistema de partículas real (no GIF): cada gota es un
 * segmento de línea con gravedad, viento y velocidad propia.
 */
export class Rain extends Effect {
  private drops: Drop[] = [];
  private intensity = 50; // 0-100 -> cantidad de gotas
  private wind = 0; // -50 a 50
  private size = 3; // grosor/longitud base
  private opacity = 60; // 0-100

  configure(settings: Record<string, number | boolean>): void {
    if (typeof settings.intensity === 'number') this.intensity = settings.intensity;
    if (typeof settings.wind === 'number') this.wind = settings.wind;
    if (typeof settings.size === 'number') this.size = settings.size;
    if (typeof settings.opacity === 'number') this.opacity = settings.opacity;
    this.syncDropCount();
  }

  resize(width: number, height: number): void {
    super.resize(width, height);
    this.syncDropCount();
  }

  private targetCount(): number {
    // 0-100 de intensidad -> hasta ~600 gotas en pantalla FullHD.
    const density = this.intensity / 100;
    return Math.round(density * 600 * (this.width / 1920 || 1));
  }

  private makeDrop(): Drop {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      length: this.size * (4 + Math.random() * 4),
      speed: 400 + Math.random() * 400,
    };
  }

  private syncDropCount(): void {
    const target = this.targetCount();
    while (this.drops.length < target) this.drops.push(this.makeDrop());
    if (this.drops.length > target) this.drops.length = target;
  }

  update(deltaMs: number): void {
    const dt = deltaMs / 1000;
    const windPx = this.wind * 20;

    for (const drop of this.drops) {
      drop.y += drop.speed * dt;
      drop.x += windPx * dt;

      if (drop.y > this.height) {
        drop.y = -drop.length;
        drop.x = Math.random() * this.width;
      }
      if (drop.x > this.width) drop.x = 0;
      if (drop.x < 0) drop.x = this.width;
    }
  }

  draw(): void {
    if (!this.enabled || this.drops.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = `rgba(174, 220, 255, ${this.opacity / 100})`;
    ctx.lineWidth = Math.max(1, this.size / 3);
    ctx.lineCap = 'round';

    const windPx = this.wind * 20;
    const angle = Math.atan2(600, windPx || 0.0001);

    for (const drop of this.drops) {
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(
        drop.x - Math.cos(angle) * drop.length,
        drop.y - Math.sin(angle) * drop.length,
      );
      ctx.stroke();
    }
    ctx.restore();
  }
}
