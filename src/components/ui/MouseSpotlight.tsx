import React, { useEffect, useRef } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

interface MouseSpotlightProps {
  particleDensity: 'low' | 'medium' | 'high';
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export const MouseSpotlight: React.FC<MouseSpotlightProps> = ({
  particleDensity,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouse = useMousePosition(!reducedMotion);
  const mouseRef = useRef(mouse);

  useEffect(() => {
    mouseRef.current = mouse;
  }, [mouse]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const countMap = { low: 22, medium: 46, high: 78 };
    const count = countMap[particleDensity];

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.35 + 0.12,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight =
        getComputedStyle(document.documentElement)
          .getPropertyValue('--is-light')
          .trim() === '1';

      const dotColor = isLight ? '79, 70, 229' : '165, 180, 252';
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle gravitational pull near cursor
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 160) {
          p.x += (dx / dist) * 0.16;
          p.y += (dy / dist) * 0.16;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotColor}, ${p.alpha})`;
        ctx.fill();
      }

      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(raf);
    };
  }, [particleDensity, reducedMotion]);

  return (
    <>
      {/* Subtle ambient background particle field */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-75"
        />
      )}

      {/* Global mouse-following spotlight glow */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(640px circle at ${mouse.x}px ${mouse.y}px, var(--glow-primary), transparent 65%)`,
          }}
        />
      )}
    </>
  );
};
