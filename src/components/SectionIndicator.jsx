import { useEffect, useState } from 'react';

const sections = [
  { id: 'hero', label: 'Intro', kind: 'stage', page: 0 },
  { id: 'about', label: 'About', kind: 'stage', page: 1 },
  { id: 'capabilities', label: 'What I Do', kind: 'section' },
  { id: 'journey', label: 'Journey', kind: 'section' },
  { id: 'work', label: 'My Work', kind: 'section' },
  { id: 'stack', label: 'Tech Stack', kind: 'section' },
  { id: 'contact', label: 'Contact', kind: 'section' },
];

export default function SectionIndicator({ heroPage = 0 }) {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;

      // When at the top stage, follow Hero (page 0) vs About (page 1)
      if (y < vh * 0.45) {
        setActiveId(heroPage === 1 ? 'about' : 'hero');
        return;
      }

      // Near the bottom of the page, highlight Contact cleanly
      const remaining = document.documentElement.scrollHeight - vh - y;
      if (remaining < 140) {
        setActiveId('contact');
        return;
      }

      // Otherwise pick the section closest to the upper-middle viewport line
      const probe = y + vh * 0.4;
      let current = 'capabilities';
      for (const s of sections) {
        if (s.kind !== 'section') continue;
        const el = document.getElementById(s.id);
        if (!el) continue;
        if (el.offsetTop <= probe) {
          current = s.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [heroPage]);

  const handleClick = (s) => {
    if (s.kind === 'stage') {
      window.dispatchEvent(
        new CustomEvent('hero-stage', { detail: s.page === 1 ? 'about' : 'hero' })
      );
      return;
    }
    // Keep hero stage on About behind the scenes when jumping lower
    window.dispatchEvent(new CustomEvent('hero-stage-silent', { detail: 1 }));
    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Page sections"
      className="hidden lg:flex fixed right-6 xl:right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {sections.map((s) => {
        const isActive = activeId === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => handleClick(s)}
            aria-label={`Go to ${s.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex items-center gap-3 cursor-pointer py-0.5"
          >
            <span
              className={`pointer-events-none font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded-full bg-[#0b080c]/85 border border-white/[0.08] backdrop-blur-sm transition-all duration-200 ${
                isActive
                  ? 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#c2a4ff]'
                  : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#eae5ec]/75'
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-2 h-7 bg-[#c2a4ff] shadow-[0_0_14px_rgba(194,164,255,0.9)]'
                  : 'w-2 h-2 bg-white/25 group-hover:bg-[#c2a4ff]/70 group-hover:scale-125'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
