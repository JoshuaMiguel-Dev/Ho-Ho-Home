import { useEffect, useRef, useState } from 'react';
import { useAppState } from '../context/AppStateContext';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  opacity: number;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Lightweight, low-CPU canvas snowfall overlay.
 * Automatically stops when snow is toggled off, when prefers-reduced-motion
 * is enabled, or while the tab is hidden.
 */
export function SnowfallOverlay() {
  const { state } = useAppState();
  const prefersReducedMotion = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const enabled = state.settings.snowEnabled && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastTime = performance.now();

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const flakeCount = width < 500 ? 26 : 40;
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 2.2 + Math.random() * 2.8,
      speedY: 16 + Math.random() * 24,
      driftX: 8 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.45 + Math.random() * 0.4,
    }));

    function drawFrame(now: number) {
      if (!ctx) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY * dt;
        flake.phase += dt * 0.9;
        flake.x += Math.sin(flake.phase) * flake.driftX * dt;

        if (flake.y > height + flake.radius) {
          flake.y = -flake.radius * 2;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + flake.radius) flake.x = -flake.radius;
        if (flake.x < -flake.radius) flake.x = width + flake.radius;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 235, 245, ${flake.opacity})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(74, 47, 39, ${flake.opacity * 0.22})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    function startLoop() {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(drawFrame);
    }

    function stopLoop() {
      window.cancelAnimationFrame(rafId);
    }

    function onVisibilityChange() {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
