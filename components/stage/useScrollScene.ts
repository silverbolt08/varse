'use client';

import { useEffect, useRef } from 'react';
import { sceneAt, type SceneId, type SceneRange, type SceneState } from '../../lib/scroll/director';

/**
 * Measures every `[data-scene]` section and keeps a ref of where the reader is.
 * A scene runs while the middle of the viewport is inside its section.
 */
export function useScrollScene() {
  const scene = useRef<SceneState>({ id: 'hero', t: 0 });

  useEffect(() => {
    let ranges: SceneRange[] = [];

    const measure = () => {
      const half = window.innerHeight / 2;
      ranges = [...document.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        return { id: el.dataset.scene as SceneId, start: top - half, end: top + el.offsetHeight - half };
      });
      update();
    };
    const update = () => {
      scene.current = sceneAt(window.scrollY, ranges);
      document.documentElement.dataset.scene = scene.current.id;
      document.documentElement.style.setProperty('--scene-t', scene.current.t.toFixed(4));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);

  return scene;
}
