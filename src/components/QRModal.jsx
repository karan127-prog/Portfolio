import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import QRCode from 'qrcode';
import { Check, Copy, Download, QrCode, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import { getDefaultSiteUrl } from '../utils/siteUrl';
import QRCodeCanvas from './QRCodeCanvas';
import Magnetic from './Magnetic';

export default function QRModal({ open, onClose }) {
  const [url, setUrl] = useState(getDefaultSiteUrl);
  const [copied, setCopied] = useState(false);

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

  const safeUrl = url.trim() || getDefaultSiteUrl();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(safeUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = async () => {
    try {
      const normalized = safeUrl.replace(/\/+$/, '');
      if (normalized === 'https://portfolio-d8mv.onrender.com') {
        const link = document.createElement('a');
        link.href = '/karan-portfolio-qr.png?v=3';
        link.download = 'karan-kumar-portfolio-qr.png';
        link.click();
        return;
      }
      const dataUrl = await QRCode.toDataURL(safeUrl, {
        width: 1024,
        margin: 3,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#0b0614',
          light: '#f6f2ff',
        },
      });
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'karan-kumar-portfolio-qr.png';
      link.click();
    } catch {
      // Ignore download failure
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-[#c084fc]/35 bg-[#08060e]/95 p-6 sm:p-7 shadow-[0_30px_90px_rgba(0,0,0,0.88),0_0_55px_rgba(124,58,237,0.28)] space-y-6"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR code modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#f2eff7]/80 hover:text-white hover:border-[#c084fc]/60 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 pr-8">
              <div className="w-10 h-10 rounded-xl border border-[#c084fc]/35 bg-[#a855f7]/15 flex items-center justify-center text-[#c084fc]">
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c084fc]">
                  Scan &amp; Share
                </p>
                <h3 id="qr-modal-title" className="text-lg font-semibold text-[#f2eff7]">
                  {profile.name} Portfolio QR
                </h3>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="p-3.5 rounded-2xl bg-[#f6f2ff] border-2 border-[#c084fc]/60 shadow-[0_0_40px_rgba(168,85,247,0.35)]">
                <QRCodeCanvas value={safeUrl} size={220} />
              </div>
              <p className="text-xs text-center text-[#f2eff7]/60">
                Point any phone camera to open your portfolio instantly.
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="qr-url-input" className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f2eff7]/50">
                Target URL (paste your Render URL to update)
              </label>
              <input
                id="qr-url-input"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://your-site.onrender.com"
                className="w-full rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 text-xs font-mono text-[#f2eff7] focus:outline-none focus:border-[#c084fc]/70"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Magnetic strength={0.28}>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#c084fc] text-[#020204] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#d8b4fe] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download PNG
                </button>
              </Magnetic>

              <Magnetic strength={0.28}>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.04] text-[#f2eff7] text-xs font-mono uppercase tracking-[0.12em] hover:border-[#c084fc]/60 hover:text-[#c084fc] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy URL
                    </>
                  )}
                </button>
              </Magnetic>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
