'use client';

import { useEffect, useState } from 'react';
import { setSoundOn } from '../../lib/sound/engine';
import { readSound, writeSound } from '../../lib/sound/preference';

/** Off by default. A remembered "on" waits for the visitor's first gesture to start audio. */
export function SoundToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!readSound(window.localStorage)) return;
    setOn(true);
    const start = () => setSoundOn(true);
    window.addEventListener('pointerdown', start, { once: true });
    window.addEventListener('keydown', start, { once: true });
    return () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    };
  }, []);

  const toggle = () => {
    const next = !on;
    setOn(next);
    writeSound(window.localStorage, next);
    setSoundOn(next);
  };

  return (
    <button type="button" aria-pressed={on} onClick={toggle} className="flex items-center gap-2 font-medium">
      <span>Sound</span>
      <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
        {[0.5, 1, 0.7].map((h, i) => (
          <span
            key={i}
            className={`block w-[2px] bg-current transition-[height] duration-300 ${on ? 'sound-bar' : ''}`}
            style={{ height: on ? `${h * 100}%` : '2px', animationDelay: `${i * 120}ms` }}
          />
        ))}
      </span>
    </button>
  );
}
