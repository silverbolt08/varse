'use client';

import { useEffect, useRef } from 'react';

type Mode = 'fan' | 'stamp' | 'dot';

function modeFor(scene: string | undefined): Mode {
  if (scene === 'hero') return 'fan';
  if (scene === 'split') return 'stamp';
  return 'dot';
}

/**
 * The cursor says what it does here: a desk fan over the pile, a rubber stamp
 * over the stream, a dot elsewhere that opens up over anything clickable.
 * Fine pointers only; touch keeps the system's own behaviour.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia('(pointer: fine)').matches) return;
    const html = document.documentElement;
    html.dataset.cursor = '';

    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let frame = 0;
    let shown = false;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        cx = x;
        cy = y;
        el.dataset.shown = '';
      }
      const target = e.target as Element | null;
      el.dataset.over = target?.closest('a, button, [role="button"]') ? 'link' : '';
    };
    const leave = () => {
      shown = false;
      delete el.dataset.shown;
    };
    const tick = () => {
      cx += (x - cx) * 0.32;
      cy += (y - cy) * 0.32;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      const mode = modeFor(html.dataset.scene);
      if (el.dataset.mode !== mode) el.dataset.mode = mode;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      delete html.dataset.cursor;
    };
  }, []);

  return (
    <div ref={root} data-cursor-el data-mode="dot" aria-hidden="true" className="cursor">
      <span className="cursor-fan" />
      <span className="cursor-stamp" />
      <span className="cursor-dot" />
    </div>
  );
}
