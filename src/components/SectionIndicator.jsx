import { useEffect, useState } from 'react';

const sections = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'What I Do' },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'My Work' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionIndicator() {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const updateActive = () => {
      const probe = window.scrollY + window.innerHeight * 0.4;
      let current = 'top';
      for (const s of sections) {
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
  }, []);

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Page sections"
      className="flex fixed right-3 sm:right-5 xl:right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 sm:gap-3"
    >
      {sections.map((s) => {
        const isActive = activeId === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => handleClick(s.id)}
            aria-label={`Go to ${s.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex items-center gap-2 sm:gap-3 cursor-pointer py-0.5"
          >
            <span className="hidden sm:inline-block pointer-events-none font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded-full bg-[#020204]/85 border border-white/[0.08] backdrop-blur-sm opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#c084fc]">
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-1.5 sm:w-2 h-5 sm:h-7 bg-[#c084fc] shadow-[0_0_14px_rgba(168,85,247,0.95)]'
                  : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/25 group-hover:bg-[#c084fc]/70 group-hover:scale-125'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
