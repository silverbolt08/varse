import { PAPER_KINDS, type PaperKindId } from './kinds';
import { mulberry32 } from './rng';

/** Four columns by as many rows as needed. */
export function atlasGrid(count: number): { cols: number; rows: number } {
  const cols = Math.min(4, count);
  return { cols, rows: Math.ceil(count / cols) };
}

/**
 * The texture rectangle for sheet kind `index`, in UV space with v pointing up
 * (three.js flips canvas textures), so index 0 is the top-left cell.
 */
export function uvRect(index: number, count: number): { u: number; v: number; w: number; h: number } {
  const { cols, rows } = atlasGrid(count);
  const col = index % cols;
  const row = Math.floor(index / cols);
  const w = 1 / cols;
  const h = 1 / rows;
  return { u: col * w, v: 1 - (row + 1) * h, w, h };
}

const TONER = '#000000';
const CARBON = '#8C9091';
const SHEET = '#F8F8F5';

/** Paints every paperwork kind into one canvas, once the type has loaded. */
export async function drawAtlas(cell: { w: number; h: number }): Promise<HTMLCanvasElement> {
  await Promise.race([
    Promise.all([document.fonts.load('600 20px Switzer'), document.fonts.load('400 20px Switzer')]),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ]);

  const { cols, rows } = atlasGrid(PAPER_KINDS.length);
  const canvas = document.createElement('canvas');
  canvas.width = cols * cell.w;
  canvas.height = rows * cell.h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  PAPER_KINDS.forEach((kind, i) => {
    ctx.save();
    ctx.translate((i % cols) * cell.w, Math.floor(i / cols) * cell.h);
    paint(ctx, kind.id, kind.title, cell.w, cell.h, mulberry32(i + 11));
    ctx.restore();
  });

  return canvas;
}

function paint(
  ctx: CanvasRenderingContext2D,
  id: PaperKindId,
  title: string,
  w: number,
  h: number,
  rand: () => number,
) {
  const m = w * 0.09; // margin
  const unit = w / 30;

  ctx.fillStyle = SHEET;
  ctx.fillRect(0, 0, w, h);

  // Title, the one legible line on every sheet.
  ctx.fillStyle = TONER;
  ctx.font = `600 ${unit * 1.55}px Switzer, system-ui, sans-serif`;
  ctx.textBaseline = 'top';
  ctx.fillText(title, m, m, w - 2 * m);

  const lines = (y: number, count: number, gap = unit * 0.95, width = 1) => {
    ctx.fillStyle = TONER;
    ctx.globalAlpha = 0.72;
    for (let k = 0; k < count; k++) {
      const len = (w - 2 * m) * width * (0.55 + rand() * 0.45);
      ctx.fillRect(m, y + k * gap, len, unit * 0.32);
    }
    ctx.globalAlpha = 1;
    return y + count * gap;
  };
  const box = (x: number, y: number, bw: number, bh: number) => {
    ctx.strokeStyle = CARBON;
    ctx.lineWidth = Math.max(1, unit * 0.08);
    ctx.strokeRect(x, y, bw, bh);
  };
  const table = (y: number, rowsN: number, colsN: number) => {
    const tw = w - 2 * m;
    const rh = unit * 1.3;
    ctx.strokeStyle = CARBON;
    ctx.lineWidth = Math.max(1, unit * 0.06);
    for (let r = 0; r <= rowsN; r++) {
      ctx.beginPath();
      ctx.moveTo(m, y + r * rh);
      ctx.lineTo(m + tw, y + r * rh);
      ctx.stroke();
    }
    ctx.fillStyle = TONER;
    ctx.globalAlpha = 0.6;
    for (let r = 0; r < rowsN; r++) {
      for (let c = 0; c < colsN; c++) {
        ctx.fillRect(m + (c * tw) / colsN + unit * 0.3, y + r * rh + rh * 0.38, (tw / colsN) * (0.3 + rand() * 0.5), unit * 0.28);
      }
    }
    ctx.globalAlpha = 1;
    return y + rowsN * rh;
  };

  let y = m + unit * 3.2;
  switch (id) {
    case 'invoice':
      box(w - m - unit * 8, m, unit * 8, unit * 3.4);
      y = lines(y, 4, unit, 0.5);
      y = table(y + unit * 1.5, 9, 4);
      box(w - m - unit * 10, y + unit, unit * 10, unit * 2.2);
      lines(y + unit * 5, 3);
      break;
    case 'utility-bill': {
      y = lines(y, 3, unit, 0.6);
      const base = y + unit * 9;
      ctx.fillStyle = TONER;
      for (let b = 0; b < 12; b++) {
        const bh = unit * (2 + rand() * 6);
        ctx.globalAlpha = b === 11 ? 1 : 0.5;
        ctx.fillRect(m + b * unit * 2, base - bh, unit * 1.3, bh);
      }
      ctx.globalAlpha = 1;
      y = table(base + unit * 1.5, 6, 3);
      lines(y + unit * 1.5, 4);
      break;
    }
    case 'vendor-form':
      for (let r = 0; r < 9; r++) {
        lines(y, 1, unit, 0.25);
        box(m + (w - 2 * m) * 0.38, y - unit * 0.5, (w - 2 * m) * 0.62, unit * 1.5);
        y += unit * 2.3;
      }
      for (let c = 0; c < 3; c++) box(m, y + c * unit * 1.6, unit, unit);
      lines(y + unit * 0.2, 3, unit * 1.6, 0.6);
      ctx.fillStyle = TONER;
      ctx.fillRect(m, h - m - unit, (w - 2 * m) * 0.45, Math.max(1, unit * 0.08));
      break;
    case 'email':
      y = lines(y, 3, unit * 1.1, 0.55);
      ctx.fillStyle = CARBON;
      ctx.fillRect(m, y + unit * 0.4, w - 2 * m, Math.max(1, unit * 0.06));
      y = lines(y + unit * 1.6, 8);
      y = lines(y + unit, 6);
      ctx.fillStyle = CARBON;
      ctx.fillRect(m, y + unit * 0.6, unit * 0.18, unit * 8);
      lines(y + unit, 7, unit * 0.95, 0.9);
      break;
    case 'kyc-form':
      box(w - m - unit * 7, y, unit * 7, unit * 9);
      for (let r = 0; r < 6; r++) {
        lines(y, 1, unit, 0.18);
        box(m, y + unit * 0.7, (w - 2 * m) * 0.6, unit * 1.4);
        y += unit * 2.8;
      }
      y = lines(y + unit, 5);
      ctx.fillStyle = TONER;
      ctx.fillRect(w - m - unit * 9, h - m - unit, unit * 9, Math.max(1, unit * 0.08));
      break;
    case 'spreadsheet': {
      const cw = (w - 2 * m) / 6;
      const rh = unit * 1.1;
      ctx.strokeStyle = CARBON;
      ctx.lineWidth = Math.max(1, unit * 0.05);
      for (let r = 0; r <= 30; r++) {
        ctx.beginPath();
        ctx.moveTo(m, y + r * rh);
        ctx.lineTo(w - m, y + r * rh);
        ctx.stroke();
      }
      for (let c = 0; c <= 6; c++) {
        ctx.beginPath();
        ctx.moveTo(m + c * cw, y);
        ctx.lineTo(m + c * cw, y + 30 * rh);
        ctx.stroke();
      }
      ctx.fillStyle = TONER;
      ctx.globalAlpha = 0.6;
      for (let r = 0; r < 30; r++) {
        for (let c = 0; c < 6; c++) {
          if (rand() < 0.75) ctx.fillRect(m + c * cw + unit * 0.25, y + r * rh + rh * 0.36, cw * (0.25 + rand() * 0.55), unit * 0.26);
        }
      }
      ctx.globalAlpha = 1;
      break;
    }
    case 'job-brief':
      y = lines(y, 2, unit, 0.4);
      y = lines(y + unit, 6);
      for (let b = 0; b < 7; b++) {
        ctx.fillStyle = TONER;
        ctx.fillRect(m, y + unit * 1.2 + b * unit * 1.3, unit * 0.4, unit * 0.4);
        ctx.globalAlpha = 0.72;
        ctx.fillRect(m + unit, y + unit * 1.2 + b * unit * 1.3, (w - 2 * m - unit) * (0.4 + rand() * 0.5), unit * 0.32);
        ctx.globalAlpha = 1;
      }
      lines(y + unit * 11, 6);
      break;
  }

  // Photocopy speckle.
  ctx.fillStyle = TONER;
  for (let k = 0; k < 140; k++) {
    ctx.globalAlpha = 0.05 + rand() * 0.15;
    const r = rand() * unit * 0.12;
    ctx.fillRect(rand() * w, rand() * h, r, r);
  }
  ctx.globalAlpha = 1;
}
