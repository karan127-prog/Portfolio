import { useEffect, useRef } from 'react';

export default function CursorSparkles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFine) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let width = 0;
    let height = 0;
    let particles = [];
    let lastSpawn = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const spawn = (x, y) => {
      const isPurple = Math.random() < 0.65;
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75 - 0.25,
        r: 1.1 + Math.random() * 1.9,
        life: 1,
        decay: 0.02 + Math.random() * 0.018,
        color: isPurple ? '192,132,252' : '244,240,255',
      });
      if (particles.length > 90) {
        particles = particles.slice(-90);
      }
    };

    const handleMove = (e) => {
      const now = performance.now();
      if (now - lastSpawn > 18) {
        spawn(e.clientX, e.clientY);
        lastSpawn = now;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const radius = p.r * p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${(p.life * 0.85).toFixed(3)})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${p.color},0.9)`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      rafId = requestAnimationFrame(draw);
    };

    draw();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] block w-full h-full"
    />
  );
}
