import { motion } from 'framer-motion';
import { journey } from '../data/portfolio';

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative min-h-[100svh] flex items-center py-24 lg:py-28 border-t border-white/[0.06]"
    >
      <div className="w-[92%] max-w-[1160px] mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center space-y-3"
        >
          <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c2a4ff]">
            Education &amp; Path
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] text-[#eae5ec]">
            My Journey{' '}
            <span className="font-light text-[#c2a4ff]">&amp; Milestones</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#c2a4ff]/80 via-[#c2a4ff]/35 to-transparent"
          />

          <div className="space-y-12 md:space-y-16">
            {journey.map((item, idx) => (
              <motion.div
                key={`${item.year}-${item.role}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative grid md:grid-cols-12 gap-4 md:gap-10 items-start"
              >
                <div className="md:col-span-5 md:text-right space-y-1">
                  <p className="text-xl sm:text-2xl font-semibold text-[#eae5ec]">
                    {item.role}
                  </p>
                  <p className="text-sm font-medium text-[#c2a4ff]">
                    {item.place}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#eae5ec]/45 pt-0.5">
                    {item.tag}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:flex-col items-center gap-3 md:gap-2">
                  <span className="hidden md:flex w-3.5 h-3.5 rounded-full bg-[#c084fc] shadow-[0_0_20px_rgba(168,85,247,0.95)] ring-4 ring-[#020204]" />
                  <span className="text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[#eae5ec]/80 font-mono">
                    {item.year}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#eae5ec]/65">
                    {item.summary}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
