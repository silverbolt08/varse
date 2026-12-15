'use client';

import { useEffect, useState } from 'react';
import { caseBySlug } from '../../lib/content/cases';
import { STREAM_MAX } from '../../lib/scroll/layouts';
import { SPLIT_POOL } from '../../lib/stage/splitPool';
import { scheduleStamps } from '../../lib/stage/stampSchedule';
import { thump } from '../../lib/sound/engine';
import { STAMP_INK, stamps, type Stamp } from '../../lib/stamps';

/**
 * The latest stamp in words, with the file it comes from. Server-rendered with
 * the first stamp, so the reason is readable even without the paper.
 */
export function StampReadout() {
  const [stamp, setStamp] = useState<Stamp>(SPLIT_POOL[0]);

  useEffect(() => {
    let frame = 0;
    // The scroll's latest stamp, tracked apart from what is shown, so a stamp
    // the reader clicked stays up until the scroll stamps something new.
    let lastScrolled = '';
    const tick = () => {
      const root = document.documentElement;
      if (root.dataset.scene === 'split') {
        const t = parseFloat(getComputedStyle(root).getPropertyValue('--scene-t')) || 0;
        const due = scheduleStamps(t, STREAM_MAX, SPLIT_POOL);
        const latest = due[due.length - 1]?.stamp;
        if (latest && latest.id !== lastScrolled) {
          if (lastScrolled) thump();
          lastScrolled = latest.id;
          setStamp(latest);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    const onStamp = (e: Event) => {
      const found = stamps.find((s) => s.id === (e as CustomEvent<string>).detail);
      if (found) {
        thump();
        setStamp(found);
      }
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener('varse:stamp', onStamp);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('varse:stamp', onStamp);
    };
  }, []);

  const system = caseBySlug(stamp.system);

  return (
    <div
      data-stamp-readout
      data-stamp-id={stamp.id}
      aria-live="polite"
      className="mt-6 max-w-[22rem] bg-photocopy px-5 py-4 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] md:absolute md:bottom-12 md:left-[40%] md:mt-0"
    >
      <p className="text-[1.35rem] leading-tight font-semibold" style={{ color: STAMP_INK[stamp.kind] }}>
        {stamp.verdict}
      </p>
      <p className="mt-1 text-[1rem] leading-snug">{stamp.reason}</p>
      <p className="mt-3 text-[0.85rem] leading-snug">
        From {system ? capitalise(system.slug) : stamp.system}, {stamp.source.path}
      </p>
    </div>
  );
}

function capitalise(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
