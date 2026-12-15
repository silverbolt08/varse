'use client';

import { useRef, useState, type PointerEvent } from 'react';

/** A sheet half under the page edge. Drag it back out. */
export function LostSheet() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const start = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    setOffset({ x: start.current.ox + e.clientX - start.current.x, y: start.current.oy + e.clientY - start.current.y });
  };
  const up = () => {
    start.current = null;
  };

  return (
    <div
      aria-hidden="true"
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px) rotate(${-8 + offset.x / 40}deg)` }}
      className="absolute right-[6%] bottom-[-38vh] h-[62vh] w-[44vh] cursor-grab touch-none bg-white p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] select-none active:cursor-grabbing"
    >
      <div className="h-3 w-2/3 bg-toner" />
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} className="mt-4 h-2 bg-toner/70" style={{ width: `${55 + ((i * 37) % 45)}%` }} />
      ))}
    </div>
  );
}
