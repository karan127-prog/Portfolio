import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Clock,
  Code2,
  Cpu,
  Shield,
  Terminal,
  Wallet,
  X,
} from 'lucide-react';
import { projects } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';
import { SplitChars } from './SplitReveal';
import Magnetic from './Magnetic';
import ProjectModal from './ProjectModal';

const iconMap = {
  cpu: Cpu,
  shield: Shield,
  wallet: Wallet,
  chart: BarChart3,
  code: Code2,
  terminal: Terminal,
  clock: Clock,
};

const filters = ['All', 'Live', 'Web Apps', 'Python'];

function matchesFilter(project, filter) {
  if (filter === 'All') return true;
  if (filter === 'Live') return Boolean(project.live);
  if (filter === 'Web Apps')
    return project.tech.some((t) => ['HTML', 'Flask', 'JavaScript'].includes(t));
  if (filter === 'Python') return project.tech.includes('Python');
  return true;
}

function SpotlightProjectCard({ project, idx, onOpen }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(py, { stiffness: 180, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    px.set(nx - 0.5);
    py.set(ny - 0.5);
    setSpot({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  const Icon = iconMap[project.icon] || Code2;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
      className="[perspective:1000px]"
    >
      <motion.article
        ref={cardRef}
        data-cursor="hover"
        role="button"
        tabIndex={0}
        onClick={() => onOpen(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(project);
          }
        }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-full flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#090610]/80 backdrop-blur-sm overflow-hidden hover:border-[#c084fc]/55 transition-colors duration-300 cursor-pointer will-change-transform"
      >
        {/* Dynamic cursor-tracking purple spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(192,132,252,0.18), transparent 65%)`,
          }}
        />

        <div
          className={`relative h-44 bg-gradient-to-br ${project.accent} p-6 flex flex-col justify-between overflow-hidden`}
        >
          {project.images?.[0] && (
            <img
              src={project.images[0].src}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35 transition-all duration-500 group-hover:opacity-55 group-hover:scale-105"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090610] via-[#090610]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#c084fc]/[0.18] blur-3xl transition-transform duration-500 group-hover:scale-125"
          />
          <div className="relative flex items-center justify-between">
            <span className="text-3xl font-light font-mono text-[#eae5ec]/35">
              {project.index}
            </span>
            <div className="flex items-center gap-2">
              {project.live && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#c084fc]/20 text-[#efe5ff] border border-[#c084fc]/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc]" />
                  Live
                </span>
              )}
              <div className="w-9 h-9 rounded-xl border border-white/15 bg-black/25 flex items-center justify-center text-[#c084fc]">
                <Icon className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="relative">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c084fc]/90">
              {project.category}
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#eae5ec]">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="relative z-20 p-6 flex flex-col flex-1 justify-between gap-5">
          <p className="text-sm leading-relaxed text-[#eae5ec]/70">
            {project.description}
          </p>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono text-[#eae5ec]/80 bg-white/[0.04] border border-white/[0.07]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#eae5ec]/75 hover:text-[#c084fc] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                Source
              </a>

              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-[#c084fc] hover:text-white transition-colors"
                >
                  Visit Site
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#c084fc]/70 group-hover:text-[#c084fc] transition-colors">
                  Details →
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function WorkShowcase({ selectedSkill = null, onClearSkill }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(() => {
    if (typeof window === 'undefined') return null;
    const match = window.location.hash.match(/^#project=([a-z0-9-]+)$/i);
    if (!match) return null;
    return projects.find((p) => p.id === match[1]) || null;
  });

  // Support direct #project=<id> share links opened or changed at runtime
  useEffect(() => {
    const syncHash = () => {
      const match = window.location.hash.match(/^#project=([a-z0-9-]+)$/i);
      if (match) {
        const found = projects.find((p) => p.id === match[1]);
        if (found) {
          setSelectedProject(found);
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleCloseModal = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const visibleProjects = selectedSkill
    ? projects.filter((p) => {
        const lower = selectedSkill.toLowerCase();
        return p.tech.some(
          (t) => t.toLowerCase().includes(lower) || lower.includes(t.toLowerCase())
        );
      })
    : projects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section
      id="work"
      className="relative min-h-[100svh] flex items-center py-24 lg:py-28 border-t border-white/[0.06]"
    >
      <div className="w-[92%] max-w-[1280px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c084fc]">
              My Projects · Click a card for details
            </p>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-none text-[#eae5ec] flex items-center gap-3">
              <SplitChars text="MY" stagger={0.05} />
              <SplitChars
                text="WORK"
                delay={0.12}
                stagger={0.05}
                className="font-light text-[#c084fc]"
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {selectedSkill && (
              <button
                type="button"
                onClick={onClearSkill}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#a855f7]/25 border border-[#c084fc]/55 text-[#f5efff] hover:bg-[#a855f7]/35 transition-colors cursor-pointer"
              >
                <span>Skill: {selectedSkill}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            <div
              className="flex flex-wrap gap-1.5 p-1 rounded-full border border-white/[0.1] bg-[#08050d]/85 backdrop-blur-sm w-fit"
              role="tablist"
              aria-label="Filter projects"
            >
              {filters.map((filter) => {
                const isActive = !selectedSkill && activeFilter === filter;
                return (
                  <Magnetic key={filter} strength={0.22}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        onClearSkill?.();
                        setActiveFilter(filter);
                      }}
                      className={`relative whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                        isActive ? 'text-[#020204]' : 'text-[#eae5ec]/70 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="workFilterPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-full bg-[#c084fc]"
                        />
                      )}
                      <span className="relative z-10">{filter}</span>
                    </button>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <SpotlightProjectCard
                key={project.id}
                project={project}
                idx={idx}
                onOpen={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        onClose={handleCloseModal}
      />
    </section>
  );
}
