import { useEffect, useState } from 'react';
import { Menu, QrCode, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import RollLink from './RollLink';
import Magnetic from './Magnetic';
import LiveClock from './LiveClock';

const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

function handleNavClick(_e, _href, onDone) {
  onDone?.();
}

export default function Navbar({ onOpenResume, onOpenQR }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#020204]/85 backdrop-blur-xl border-b border-white/[0.07]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="w-[92%] max-w-[1680px] mx-auto h-20 flex items-center justify-between">
        <Magnetic strength={0.35}>
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="text-base font-semibold tracking-[0.14em] text-[#eae5ec] hover:text-[#c2a4ff] transition-colors px-1 py-1"
          >
            {profile.monogram}
            <span className="text-[#c2a4ff]">.</span>
          </a>
        </Magnetic>

        <div className="hidden md:flex items-center gap-5">
          <a
            href={`mailto:${profile.email}`}
            className="text-xs tracking-[0.08em] text-[#eae5ec]/75 hover:text-[#c084fc] transition-colors"
          >
            {profile.email}
          </a>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <LiveClock compact className="text-[11px] text-[#f2eff7]/65" />
        </div>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navLinks.map((link) => (
            <RollLink
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs font-medium tracking-[0.16em] text-[#eae5ec]/85"
            >
              {link.label}
            </RollLink>
          ))}
          <Magnetic strength={0.28}>
            <button
              type="button"
              onClick={onOpenResume}
              className="text-xs font-mono uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full border border-[#c084fc]/45 bg-[#a855f7]/12 text-[#f3e8ff] hover:bg-[#c084fc] hover:text-[#020204] transition-colors cursor-pointer"
            >
              Resume
            </button>
          </Magnetic>
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={onOpenQR}
              aria-label="Open portfolio QR code"
              title="Portfolio QR Code"
              className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#f2eff7]/80 hover:border-[#c084fc]/60 hover:text-[#c084fc] transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
            </button>
          </Magnetic>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-[#eae5ec] hover:text-[#c2a4ff] transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#020204]/95 backdrop-blur-xl border-b border-white/[0.08]">
          <nav className="w-[92%] mx-auto py-5 flex flex-col gap-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, () => setOpen(false))}
                className="text-sm font-medium tracking-[0.16em] text-[#eae5ec]/85 hover:text-[#c2a4ff]"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenResume?.();
                }}
                className="w-fit text-xs font-mono uppercase tracking-[0.14em] px-4 py-2 rounded-full border border-[#c084fc]/45 bg-[#a855f7]/12 text-[#f3e8ff] cursor-pointer"
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenQR?.();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] text-[#f2eff7] cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-[#c084fc]" />
                QR Code
              </button>
            </div>
            <a
              href={`mailto:${profile.email}`}
              onClick={() => setOpen(false)}
              className="pt-2 border-t border-white/[0.08] text-xs font-mono text-[#c2a4ff]"
            >
              {profile.email}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
