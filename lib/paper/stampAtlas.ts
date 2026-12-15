import { STAMP_INK, type Stamp } from '../stamps';
import { atlasGrid } from './atlas';

export const STAMP_TILE = { w: 640, h: 280 };

/**
 * Every stamp in the pool, drawn as a rubber-stamp impression on a transparent
 * tile: a double frame, the verdict in Tanker, the reason in Switzer. Held
 * stamps carry a signature line, because a person decides those.
 */
export async function drawStampAtlas(pool: Stamp[]): Promise<HTMLCanvasElement> {
  await Promise.race([
    Promise.all([document.fonts.load('400 40px Tanker'), document.fonts.load('600 20px Switzer')]),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);

  const { cols, rows } = atlasGrid(Math.max(1, pool.length));
  const canvas = document.createElement('canvas');
  canvas.width = cols * STAMP_TILE.w;
  canvas.height = rows * STAMP_TILE.h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  pool.forEach((stamp, i) => {
    const { w, h } = STAMP_TILE;
    ctx.save();
    ctx.translate((i % cols) * w, Math.floor(i / cols) * h);
    const ink = STAMP_INK[stamp.kind];
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;

    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, w - 60, h - 60);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `400 ${stamp.verdict.length > 12 ? 78 : 108}px Tanker, Impact, sans-serif`;
    ctx.fillText(stamp.verdict.toUpperCase(), w / 2, stamp.kind === 'held' ? 132 : 150, w - 90);

    ctx.font = '600 30px Switzer, system-ui, sans-serif';
    ctx.fillText(stamp.reason, w / 2, stamp.kind === 'held' ? 182 : 208, w - 90);

    if (stamp.kind === 'held') {
      // A person's signature: one quick looping stroke over a line.
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 130, 236);
      ctx.lineTo(w / 2 + 130, 236);
      ctx.stroke();
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 110, 228);
      ctx.bezierCurveTo(w / 2 - 80, 190, w / 2 - 60, 250, w / 2 - 30, 214);
      ctx.bezierCurveTo(w / 2 - 10, 190, w / 2 + 10, 240, w / 2 + 40, 210);
      ctx.bezierCurveTo(w / 2 + 70, 186, w / 2 + 80, 236, w / 2 + 120, 222);
      ctx.stroke();
    }
    ctx.restore();
  });

  return canvas;
}
