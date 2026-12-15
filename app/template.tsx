'use client';

import gsap from 'gsap';
import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** True until the first page has mounted: the page turn plays only on navigation. */
let firstLoad = true;

/**
 * Every route change turns a page: a sheet that covered the old route slides
 * off to the left, uncovering the new one.
 */
export default function Template({ children }: { children: ReactNode }) {
  const sheet = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el) return;
    if (firstLoad) {
      firstLoad = false;
      el.style.display = 'none';
      return;
    }
    const tween = gsap.fromTo(
      el,
      { xPercent: 0, rotate: 0 },
      {
        xPercent: -112,
        rotate: -4,
        duration: 0.6,
        ease: 'power3.inOut',
        onComplete: () => {
          el.style.display = 'none';
        },
      },
    );
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <>
      <div
        ref={sheet}
        data-page-turn
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] origin-bottom-left bg-white shadow-[30px_0_60px_-20px_rgba(0,0,0,0.45)]"
      />
      {children}
    </>
  );
}
