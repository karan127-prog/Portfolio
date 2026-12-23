import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Clock,
  Code2,
  Shield,
  Terminal,
  Wallet,
} from 'lucide-react';
import { projects } from '../data/portfolio';
import { GitHubIcon } from './SocialIcons';
import { SplitChars } from './SplitReveal';
import Magnetic from './Magnetic';

const iconMap = {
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

export default function WorkShowcase() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects = projects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section
      id="work"
      className="relative py-24 lg:py-32 border-t border-white/[0.06]"
    >
      <div className="w-[92%] max-w-[1280px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c2a4ff]">
              Selected Projects
            </p>
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] leading-none text-[#eae5ec] flex items-center gap-3">
              <SplitChars text="MY" stagger={0.05} />
              <SplitChars
                text="WORK"
                delay={0.12}
                stagger={0.05}
                className="font-light text-[#c2a4ff]"
              />
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1 rounded-full border border-white/[0.1] bg-[#110d15] w-fit"
            role="tablist"
            aria-label="Filter projects"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <Magnetic key={filter} strength={0.22}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      isActive ? 'text-[#0b080c]' : 'text-[#eae5ec]/70 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#c2a4ff]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                </Magnetic>
              );
            })}
          </div>
        </div>

        {/* Clean normal-scroll grid — never hijacks your scroll wheel */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const Icon = iconMap[project.icon] || Code2;
              return (
                <motion.article
                  key={project.id}
                  layout
                  data-cursor="hover"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#110d15] overflow-hidden hover:border-[#c2a4ff]/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`relative h-44 bg-gradient-to-br ${project.accent} p-6 flex flex-col justify-between overflow-hidden`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#c2a4ff]/[0.18] blur-3xl transition-transform duration-500 group-hover:scale-125"
                    />
                    <div className="relative flex items-center justify-between">
                      <span className="text-3xl font-light font-mono text-[#eae5ec]/35">
                        {project.index}
                      </span>
                      <div className="flex items-center gap-2">
                        {project.live && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#c2a4ff]/20 text-[#efe5ff] border border-[#c2a4ff]/40">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#c2a4ff]" />
                            Live
                          </span>
                        )}
                        <div className="w-9 h-9 rounded-xl border border-white/15 bg-black/25 flex items-center justify-center text-[#c2a4ff]">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c2a4ff]/90">
                        {project.category}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#eae5ec]">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-5">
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
                          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#eae5ec]/75 hover:text-[#c2a4ff] transition-colors"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          Source
                        </a>

                        {project.live ? (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-[#c2a4ff] hover:text-white transition-colors"
                          >
                            Visit Site
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        ) : (
                          <span className="font-mono text-[11px] text-[#eae5ec]/40">
                            {project.year}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
