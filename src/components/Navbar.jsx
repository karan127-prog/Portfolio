import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';
import RollLink from './RollLink';
import Magnetic from './Magnetic';

const navLinks = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
];

function handleNavClick(e, href, onDone) {
  if (href === '#about') {
    e.preventDefault();
    if (window.innerWidth >= 1024) {
      window.dispatchEvent(new CustomEvent('hero-stage', { detail: 'about' }));
    } else {
      document.getElementById('about-mobile')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  } else if (href === '#top') {
    e.preventDefault();
    if (window.innerWidth >= 1024) {
      window.dispatchEvent(new CustomEvent('hero-stage', { detail: 'hero' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
  onDone?.();
}

export default function Navbar() {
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
          ? 'bg-[#0b080c]/90 backdrop-blur-xl border-b border-white/[0.06]'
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

        <a
          href={`mailto:${profile.email}`}
          className="hidden md:inline-block text-xs tracking-[0.08em] text-[#eae5ec]/75 hover:text-[#c2a4ff] transition-colors"
        >
          {profile.email}
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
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
        <div className="md:hidden bg-[#0b080c]/95 backdrop-blur-xl border-b border-white/[0.08]">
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
