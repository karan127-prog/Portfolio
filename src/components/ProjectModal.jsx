import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Clock,
  Code2,
  Cpu,
  Link2,
  Shield,
  Terminal,
  Wallet,
  X,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';
import Magnetic from './Magnetic';

const iconMap = {
  cpu: Cpu,
  shield: Shield,
  wallet: Wallet,
  chart: BarChart3,
  code: Code2,
  terminal: Terminal,
  clock: Clock,
};

export default function ProjectModal({ project, onClose }) {
  const [imgIndex, setImgIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const images = project?.images || [];
  const total = images.length;

  const handleCopyShareLink = async () => {
    if (!project) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#project=${project.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      window.history.replaceState(null, '', `#project=${project.id}`);
    }
    window.history.replaceState(null, '', `#project=${project.id}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (total > 1 && e.key === 'ArrowRight') {
        setImgIndex((i) => (i + 1) % total);
      }
      if (total > 1 && e.key === 'ArrowLeft') {
        setImgIndex((i) => (i - 1 + total) % total);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, total]);

  const Icon = project ? iconMap[project.icon] || Code2 : Code2;
  const activeImage = images[imgIndex];

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/78 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-2xl border border-[#c084fc]/30 bg-[#08060e]/95 shadow-[0_30px_90px_rgba(0,0,0,0.88),0_0_55px_rgba(124,58,237,0.24)]"
          >
            {/* Header */}
            <div
              className={`relative bg-gradient-to-br ${project.accent} px-6 sm:px-8 py-5 border-b border-white/[0.08] overflow-hidden`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full border border-white/15 bg-black/40 backdrop-blur-sm flex items-center justify-center text-[#f2eff7]/85 hover:text-white hover:border-[#c084fc]/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative flex items-center gap-3.5 pr-10">
                <div className="w-10 h-10 rounded-xl border border-[#c084fc]/35 bg-black/35 flex items-center justify-center text-[#c084fc] shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#c084fc]">
                      {project.index} · {project.category}
                    </span>
                    {project.live && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#a855f7]/25 text-[#f3e8ff] border border-[#c084fc]/45">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc] animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-0.5 text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#f2eff7]"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Interactive Demo Photos Gallery */}
            {activeImage && (
              <div className="px-6 sm:px-8 pt-6 space-y-3">
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/[0.1] bg-[#040308]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImage.src}
                      src={activeImage.src}
                      alt={activeImage.caption}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.28 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  {total > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setImgIndex((i) => (i - 1 + total) % total)}
                        aria-label="Previous demo photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 border border-white/15 backdrop-blur-sm flex items-center justify-center text-white hover:border-[#c084fc] hover:text-[#c084fc] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgIndex((i) => (i + 1) % total)}
                        aria-label="Next demo photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 border border-white/15 backdrop-blur-sm flex items-center justify-center text-white hover:border-[#c084fc] hover:text-[#c084fc] transition-colors cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-black/65 border border-white/10 backdrop-blur-sm text-[11px] font-mono">
                    <span className="text-[#f2eff7]/88 truncate">{activeImage.caption}</span>
                    <span className="text-[#c084fc] shrink-0">
                      {String(imgIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {total > 1 && (
                  <div className="flex gap-2.5">
                    {images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setImgIndex(i)}
                        aria-label={`Show preview ${i + 1}: ${img.caption}`}
                        className={`relative w-24 sm:w-28 aspect-[16/9] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          i === imgIndex
                            ? 'border-[#c084fc] ring-1 ring-[#c084fc]/60 opacity-100'
                            : 'border-white/10 opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img src={img.src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Project Info Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-sm sm:text-base leading-relaxed text-[#f2eff7]/78">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c084fc]">
                    Key Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#f2eff7]/75 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#c084fc] shadow-[0_0_8px_rgba(192,132,252,0.9)] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#f2eff7]/45">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md text-xs font-mono text-[#f2eff7]/88 bg-white/[0.04] border border-white/[0.09]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                {project.live && (
                  <Magnetic strength={0.3}>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c084fc] text-[#020204] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#d8b4fe] transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </Magnetic>
                )}

                <Magnetic strength={0.3}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.04] text-[#f2eff7] text-xs font-mono uppercase tracking-[0.14em] hover:border-[#c084fc]/60 hover:text-[#c084fc] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    View on GitHub
                  </a>
                </Magnetic>

                <Magnetic strength={0.28}>
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#c084fc]/35 bg-[#a855f7]/10 text-[#f3e8ff] text-xs font-mono uppercase tracking-[0.12em] hover:border-[#c084fc]/70 hover:bg-[#a855f7]/20 transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5 text-[#c084fc]" />
                        Copy Link
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
