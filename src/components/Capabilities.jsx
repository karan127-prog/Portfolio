import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { capabilities } from '../data/portfolio';
import { SplitChars } from './SplitReveal';

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="capabilities"
      className="relative min-h-[100svh] flex items-center py-24 lg:py-28 border-t border-white/[0.06]"
    >
      <div className="w-[92%] max-w-[1280px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c2a4ff]">
            Capabilities
          </p>
          <h2 className="text-5xl sm:text-6xl xl:text-[4.5rem] font-semibold tracking-[-0.03em] leading-[0.95] text-[#eae5ec] flex flex-col">
            <SplitChars text="WHAT" stagger={0.05} />
            <SplitChars
              text="I DO"
              delay={0.18}
              stagger={0.05}
              className="font-light text-[#eae5ec]/85"
            />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="text-sm sm:text-base text-[#eae5ec]/60 max-w-sm leading-relaxed pt-2"
          >
            Combining core computer science fundamentals with practical web
            development and clean data reporting.
          </motion.p>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {capabilities.map((cap, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <motion.div
                key={cap.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative border rounded-sm backdrop-blur-sm transition-colors duration-300 ${
                  isOpen
                    ? 'border-[#c084fc]/45 bg-[#0a0612]/80'
                    : 'border-dashed border-white/[0.16] bg-[#06040b]/60 hover:border-[#c084fc]/35'
                }`}
              >
                {/* Crisp architectural corner ticks */}
                <span className="pointer-events-none absolute -top-px -left-px w-2.5 h-2.5 border-t border-l border-[#c2a4ff]" />
                <span className="pointer-events-none absolute -top-px -right-px w-2.5 h-2.5 border-t border-r border-[#c2a4ff]" />
                <span className="pointer-events-none absolute -bottom-px -left-px w-2.5 h-2.5 border-b border-l border-[#c2a4ff]" />
                <span className="pointer-events-none absolute -bottom-px -right-px w-2.5 h-2.5 border-b border-r border-[#c2a4ff]" />

                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between text-left cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#c2a4ff]">
                        {cap.index}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#eae5ec]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="mt-1 pl-7 text-xs font-mono tracking-[0.12em] uppercase text-[#eae5ec]/50">
                      {cap.subtitle}
                    </p>
                  </div>

                  <span className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#c2a4ff] shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-6 pt-1 space-y-4">
                        <p className="text-sm leading-relaxed text-[#eae5ec]/70 pl-7">
                          {cap.description}
                        </p>
                        <div className="pl-7">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#eae5ec]/40 mb-2.5">
                            Skillset &amp; Tools
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {cap.tools.map((tool) => (
                              <span
                                key={tool}
                                className="px-3 py-1 rounded-full text-[11px] font-medium text-[#eae5ec]/85 border border-white/[0.14] bg-white/[0.04]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
