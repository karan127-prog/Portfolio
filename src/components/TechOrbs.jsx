import { useEffect, useRef } from 'react';
import { projects, techOrbs } from '../data/portfolio';
import { SplitChars } from './SplitReveal';

export default function TechOrbs({ onSelectSkill }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const onSelectRef = useRef(onSelectSkill);

  useEffect(() => {
    onSelectRef.current = onSelectSkill;
  }, [onSelectSkill]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let hoveredName = null;

    const mouse = { x: -9999, y: -9999, active: false };

    const getRadius = (size, w) => {
      const scale = w < 640 ? 0.72 : w < 1024 ? 0.88 : 1;
      if (size === 'lg') return 58 * scale;
      if (size === 'md') return 48 * scale;
      return 40 * scale;
    };

    const hasMatchingProject = (skill) => {
      const lower = skill.toLowerCase();
      return projects.some((p) =>
        p.tech.some((t) => t.toLowerCase().includes(lower) || lower.includes(t.toLowerCase()))
      );
    };

    let balls = [];

    const initBalls = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      balls = techOrbs.map((orb, idx) => {
        const r = getRadius(orb.size, width);
        const angle = (idx / techOrbs.length) * Math.PI * 2;
        const spread = Math.min(width, height) * 0.32;
        return {
          name: orb.name,
          accent: orb.accent,
          filterable: hasMatchingProject(orb.name),
          r,
          x: width / 2 + Math.cos(angle) * spread + (Math.random() - 0.5) * 40,
          y: height / 2 + Math.sin(angle) * spread * 0.7 + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 1.1,
          vy: (Math.random() - 0.5) * 1.1,
        };
      });
    };

    initBalls();

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;

      let found = null;
      for (const b of balls) {
        if (Math.hypot(b.x - mouse.x, b.y - mouse.y) <= b.r) {
          found = b.name;
          break;
        }
      }
      hoveredName = found;
    };

    const handleLeave = () => {
      mouse.active = false;
      hoveredName = null;
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      // Check direct click on any skill orb first
      const hit = balls.find((b) => Math.hypot(b.x - cx, b.y - cy) <= b.r);
      if (hit && hit.filterable && onSelectRef.current) {
        onSelectRef.current(hit.name);
        return;
      }

      // Otherwise burst/scatter nearby orbs
      balls.forEach((b) => {
        const dx = b.x - cx;
        const dy = b.y - cy;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 240) {
          const force = (1 - dist / 240) * 10;
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force;
        }
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < balls.length; i++) {
        const b = balls[i];
        b.vx += (cx - b.x) * 0.00055;
        b.vy += (cy - b.y) * 0.00075;

        if (mouse.active) {
          const dx = b.x - mouse.x;
          const dy = b.y - mouse.y;
          const dist = Math.hypot(dx, dy) || 1;
          const minDist = b.r + 75;
          // Gentle push only when not hovering straight on top of the orb to click it
          if (dist < minDist && dist > b.r * 0.9) {
            const push = ((minDist - dist) / minDist) * 0.95;
            b.vx += (dx / dist) * push;
            b.vy += (dy / dist) * push;
          }
        }

        b.vx *= 0.985;
        b.vy *= 0.985;
        b.x += b.vx;
        b.y += b.vy;

        const pad = 10;
        if (b.x - b.r < pad) {
          b.x = pad + b.r;
          b.vx = Math.abs(b.vx) * 0.85;
        } else if (b.x + b.r > width - pad) {
          b.x = width - pad - b.r;
          b.vx = -Math.abs(b.vx) * 0.85;
        }
        if (b.y - b.r < pad) {
          b.y = pad + b.r;
          b.vy = Math.abs(b.vy) * 0.85;
        } else if (b.y + b.r > height - pad) {
          b.y = height - pad - b.r;
          b.vy = -Math.abs(b.vy) * 0.85;
        }
      }

      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i];
          const b = balls[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const minDist = a.r + b.r + 8;

          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minDist - dist) / 2;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;

            const dvx = b.vx - a.vx;
            const dvy = b.vy - a.vy;
            const dot = dvx * nx + dvy * ny;
            if (dot < 0) {
              const impulse = dot * 0.88;
              a.vx += impulse * nx;
              a.vy += impulse * ny;
              b.vx -= impulse * nx;
              b.vy -= impulse * ny;
            }
          }
        }
      }

      for (const b of balls) {
        const isHovered = hoveredName === b.name;
        const grad = ctx.createRadialGradient(
          b.x - b.r * 0.32,
          b.y - b.r * 0.35,
          b.r * 0.12,
          b.x,
          b.y,
          b.r
        );

        if (b.accent || isHovered) {
          grad.addColorStop(0, isHovered ? 'rgba(240, 228, 255, 0.55)' : 'rgba(232, 218, 255, 0.38)');
          grad.addColorStop(0.5, 'rgba(130, 88, 214, 0.32)');
          grad.addColorStop(1, 'rgba(24, 16, 36, 0.94)');
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
          grad.addColorStop(0.55, 'rgba(42, 33, 56, 0.45)');
          grad.addColorStop(1, 'rgba(16, 12, 22, 0.94)');
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.lineWidth = isHovered ? 2.2 : 1.2;
        ctx.strokeStyle =
          isHovered
            ? 'rgba(216, 180, 254, 0.95)'
            : b.accent
            ? 'rgba(192, 132, 252, 0.65)'
            : 'rgba(234, 229, 236, 0.18)';
        ctx.stroke();

        const fontSize = Math.max(11, Math.round(b.r * 0.27));
        ctx.font = `500 ${fontSize}px Geist, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = b.accent || isHovered ? '#f5efff' : '#eae5ec';
        ctx.fillText(b.name, b.x, b.y);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    const onResize = () => initBalls();
    window.addEventListener('resize', onResize);
    canvas.addEventListener('pointermove', handleMove);
    canvas.addEventListener('pointerleave', handleLeave);
    canvas.addEventListener('click', handleClick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <section
      id="stack"
      className="relative min-h-[100svh] flex items-center py-24 lg:py-28 overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full bg-[#c084fc]/[0.1] blur-[120px]"
      />

      <div className="relative w-[92%] max-w-[1280px] mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-normal tracking-[0.02em] uppercase text-[#eae5ec] flex items-center justify-center gap-4">
            <SplitChars text="MY" stagger={0.05} />
            <SplitChars text="TECHSTACK" delay={0.12} stagger={0.04} className="text-[#c084fc]" />
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f2eff7]/45">
            Click any skill orb to filter matching projects
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px]"
        >
          <canvas
            ref={canvasRef}
            data-cursor="hover"
            className="block w-full h-full cursor-pointer"
            aria-label="Interactive skill orbs for Karan Kumar's technologies. Click an orb to filter matching projects in My Work."
          />
        </div>
      </div>
    </section>
  );
}
