import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X, Mail, MapPin, GraduationCap } from 'lucide-react';
import { capabilities, journey, profile, projects } from '../data/portfolio';
import Magnetic from './Magnetic';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="resume-print-overlay fixed inset-0 z-[95] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="resume-print-sheet relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-2xl border border-[#c084fc]/35 bg-[#08060e]/95 shadow-[0_30px_90px_rgba(0,0,0,0.88),0_0_55px_rgba(124,58,237,0.24)]"
          >
            {/* Top Action Bar (hidden when printing) */}
            <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-white/[0.08] bg-[#08060e]/95 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c084fc]">
                  Resume Preview
                </p>
                <h3 id="resume-modal-title" className="text-base font-semibold text-[#f2eff7]">
                  {profile.name} — CV
                </h3>
              </div>

              <div className="flex items-center gap-2.5">
                <Magnetic strength={0.28}>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#c084fc] text-[#020204] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#d8b4fe] transition-colors cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Save PDF
                  </button>
                </Magnetic>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#f2eff7]/80 hover:text-white hover:border-[#c084fc]/60 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Resume Sheet */}
            <div className="p-6 sm:p-10 space-y-8 text-[#f2eff7] resume-content">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.1] resume-divider">
                <div className="space-y-1">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight resume-heading">
                    {profile.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#c084fc] resume-accent">
                    {profile.degree} · {profile.university}, Neemrana
                  </p>
                </div>
                <div className="space-y-1 text-xs font-mono text-[#f2eff7]/70 resume-muted sm:text-right">
                  <p className="inline-flex sm:justify-end items-center gap-1.5 w-full">
                    <Mail className="w-3.5 h-3.5" />
                    {profile.email}
                  </p>
                  <p className="inline-flex sm:justify-end items-center gap-1.5 w-full">
                    <MapPin className="w-3.5 h-3.5" />
                    {profile.fullLocation}
                  </p>
                  <p>github.com/karan127-prog</p>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-2">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c084fc] resume-accent">
                  Profile
                </h4>
                <p className="text-sm leading-relaxed text-[#f2eff7]/78 resume-body">
                  {profile.aboutBody}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c084fc] resume-accent">
                  Education
                </h4>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold resume-heading">
                    <GraduationCap className="w-4 h-4 text-[#c084fc] resume-accent" />
                    {journey[0].role} — {journey[0].place}
                  </p>
                  <span className="font-mono text-xs text-[#f2eff7]/55 resume-muted">
                    2025 – 2029 (Expected)
                  </span>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c084fc] resume-accent">
                  Skills &amp; Tools
                </h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  {capabilities.map((cap) => (
                    <div
                      key={cap.index}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 space-y-1.5 resume-box"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider resume-heading">
                        {cap.title}
                      </p>
                      <p className="text-xs leading-relaxed text-[#f2eff7]/70 resume-body">
                        {cap.tools.join(', ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-4">
                <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#c084fc] resume-accent">
                  Selected Projects
                </h4>
                <div className="space-y-3.5">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="pb-3.5 border-b border-white/[0.06] last:border-b-0 last:pb-0 space-y-1 resume-divider"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold resume-heading">
                          {p.title}{' '}
                          <span className="font-normal text-xs text-[#f2eff7]/50 resume-muted">
                            — {p.category}
                          </span>
                        </p>
                        <span className="font-mono text-[11px] text-[#c084fc] resume-accent">
                          {p.tech.join(' · ')}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#f2eff7]/72 resume-body">
                        {p.description}
                      </p>
                      <p className="font-mono text-[11px] text-[#f2eff7]/45 resume-muted break-all">
                        {p.github}
                        {p.live ? ` · ${p.live}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
