import { useEffect, useState } from 'react';

interface MousePos {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
}

export function useMousePosition(enabled = true): MousePos {
  const [pos, setPos] = useState<MousePos>({
    x: -1000,
    y: -1000,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let latestX = -1000;
    let latestY = -1000;

    const update = () => {
      rafId = 0;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      setPos({
        x: latestX,
        y: latestY,
        normalizedX: (latestX / w) * 2 - 1,
        normalizedY: (latestY / h) * 2 - 1,
      });
    };

    const onMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  return pos;
}
