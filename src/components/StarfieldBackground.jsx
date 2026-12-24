import { useEffect, useRef } from 'react';

export default function StarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let width = 0;
    let height = 0;
    let stars = [];
    let ripples = [];

    const buildStars = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deep Galaxy star density scaled gently for viewport size
      const count = width < 640 ? 115 : Math.min(220, Math.floor((width * height) / 6200));
      stars = Array.from({ length: count }, () => {
        const isPurple = Math.random() < 0.5;
        const isBright = Math.random() < 0.17;
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          homeX: x,
          homeY: y,
          vx: 0,
          vy: 0,
          r: isBright ? 1.45 + Math.random() * 1.05 : 0.45 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          speed: 0.011 + Math.random() * 0.025,
          baseAlpha: isBright ? 0.92 : 0.32 + Math.random() * 0.52,
          color: isPurple ? '192,132,252' : '244,240,252',
          glow: isBright,
        };
      });
    };

    const handleGlobalClick = (e) => {
      if (prefersReduced) return;
      // Avoid ripple bursts inside form inputs/buttons if user just types
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const cx = e.clientX;
      const cy = e.clientY;
      ripples.push({ x: cx, y: cy, radius: 6, maxRadius: 210, alpha: 0.72 });
      if (ripples.length > 6) ripples.shift();

      // Gently nudge nearby stars outward — they spring smoothly back home
      for (const s of stars) {
        const dx = s.x - cx;
        const dy = s.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 220) {
          const push = (1 - dist / 220) * 5.2;
          s.vx += (dx / dist) * push;
          s.vy += (dy / dist) * push;
        }
      }
    };

    let frame = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame += 1;

      // Render stars with subtle spring-back physics after click ripples
      for (const s of stars) {
        s.vx += (s.homeX - s.x) * 0.018;
        s.vy += (s.homeY - s.y) * 0.018;
        s.vx *= 0.88;
        s.vy *= 0.88;
        s.x += s.vx;
        s.y += s.vy;

        const twinkle = prefersReduced
          ? 0.82
          : 0.52 + 0.48 * Math.sin(frame * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color},${alpha.toFixed(3)})`;
        if (s.glow) {
          ctx.shadowBlur = 9;
          ctx.shadowColor = `rgba(${s.color},0.9)`;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Render expanding purple click shockwave rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 5.5;
        r.alpha *= 0.945;

        if (r.alpha < 0.02 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(192,132,252,${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(168,85,247,0.8)';
        ctx.stroke();

        // Delicate secondary inner ring
        if (r.radius > 24) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.65, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(216,180,254,${(r.alpha * 0.42).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
          ctx.stroke();
        }
      }
      ctx.shadowBlur = 0;

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    buildStars();
    render();

    window.addEventListener('resize', buildStars);
    window.addEventListener('click', handleGlobalClick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildStars);
      window.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020204]"
    >
      {/* Deep Galaxy purple light pools across the pitch-black sky */}
      <div
        className="absolute -top-28 left-[10%] w-[520px] h-[520px] rounded-full blur-[140px] opacity-[0.34]"
        style={{ background: 'radial-gradient(circle, #A855F7 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[34%] -right-24 w-[540px] h-[540px] rounded-full blur-[150px] opacity-[0.28]"
        style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 left-[26%] w-[620px] h-[440px] rounded-full blur-[150px] opacity-[0.26]"
        style={{ background: 'radial-gradient(circle, #9333EA 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[60%] left-[-10%] w-[440px] h-[440px] rounded-full blur-[140px] opacity-[0.22]"
        style={{ background: 'radial-gradient(circle, #6D28D9 0%, transparent 70%)' }}
      />
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
