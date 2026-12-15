'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { markEntrancePlayed, shouldPlayEntrance } from '../../lib/stage/entrance';
import { mulberry32 } from '../../lib/paper/rng';

const SHEETS = (() => {
  const rand = mulberry32(2026);
  return Array.from({ length: 24 }, (_, i) => ({
    i,
    x: `${(rand() - 0.5) * 9}vw`,
    y: `${(rand() - 0.5) * 7}vh`,
    r: `${(rand() - 0.5) * 34}deg`,
    fx: `${(rand() - 0.5) * 60}vw`,
    fr: `${(rand() - 0.5) * 180}deg`,
  }));
})();

const PLAY_MS = 2100;
const LIFT_MS = 500;

/**
 * The first page of a visit opens on a pile landing on the desk. Varse stamps
 * the top sheet, then the whole pile lifts off. Skipped by any click, key,
 * wheel or touch, and played once per session.
 */
export function Entrance() {
  const [state, setState] = useState<'playing' | 'leaving' | 'gone'>('playing');
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!shouldPlayEntrance(window.sessionStorage)) {
      setState('gone');
      return;
    }
    markEntrancePlayed(window.sessionStorage);

    let goneTimer = 0;
    const leave = () => {
      setState((s) => (s === 'playing' ? 'leaving' : s));
      window.clearTimeout(goneTimer);
      goneTimer = window.setTimeout(() => setState('gone'), LIFT_MS);
      detach();
    };
    const playTimer = window.setTimeout(leave, PLAY_MS);
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
    const detach = () => events.forEach((e) => window.removeEventListener(e, leave));
    events.forEach((e) => window.addEventListener(e, leave, { passive: true }));
    setArmed(true);

    return () => {
      window.clearTimeout(playTimer);
      window.clearTimeout(goneTimer);
      detach();
    };
  }, []);

  if (state === 'gone') return null;

  return (
    <div
      data-entrance
      data-state={state}
      data-armed={armed ? '' : undefined}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-photocopy"
    >
      {SHEETS.map((s) => (
        <div
          key={s.i}
          className="entrance-sheet absolute h-[min(52vh,74vw)] w-[min(37vh,52vw)] bg-white shadow-[0_14px_30px_-18px_rgba(0,0,0,0.55)]"
          style={{ '--i': s.i, '--x': s.x, '--y': s.y, '--r': s.r, '--fx': s.fx, '--fr': s.fr } as CSSProperties}
        >
          <div className="mx-[12%] mt-[14%] h-[3%] w-[48%] bg-toner/80" />
          {[82, 70, 88, 64, 76, 58].map((w, k) => (
            <div key={k} className="mx-[12%] mt-[6%] h-[1.6%] bg-toner/40" style={{ width: `${w * 0.76}%` }} />
          ))}
        </div>
      ))}
      <span className="entrance-stamp font-display relative border-[6px] border-stamp px-6 py-2 text-[clamp(3rem,9vw,7rem)] leading-none text-stamp uppercase outline-[3px] outline-offset-[-14px] outline-stamp [outline-style:solid]">
        Varse
      </span>
    </div>
  );
}
