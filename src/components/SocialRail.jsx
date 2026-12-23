import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Mail, ArrowDown } from 'lucide-react';
import { profile } from '../data/portfolio';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

function MagneticIcon({ label, href, icon: Icon }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.45);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.45);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      aria-label={label}
      title={label}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className="w-9 h-9 rounded-full flex items-center justify-center text-[#eae5ec]/65 hover:text-[#c2a4ff] hover:bg-[#c2a4ff]/10 transition-colors duration-200"
    >
      <Icon className="w-[18px] h-[18px]" />
    </motion.a>
  );
}

export default function SocialRail() {
  const [hideScrollHint, setHideScrollHint] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const remaining =
        document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setHideScrollHint(remaining < 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items = [
    { label: 'GitHub', href: profile.socials.github, icon: GitHubIcon },
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: LinkedInIcon },
    { label: 'Instagram', href: profile.socials.instagram, icon: InstagramIcon },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <>
      <aside
        aria-label="Social links"
        className="hidden lg:flex fixed left-5 xl:left-7 bottom-10 z-40 flex-col items-center gap-3"
      >
        {items.map((item) => (
          <MagneticIcon key={item.label} {...item} />
        ))}
        <span className="mt-1 w-px h-14 bg-gradient-to-b from-[#c2a4ff]/60 to-transparent" />
      </aside>

      <a
        href="#about"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          if (window.innerWidth >= 1024) {
            window.dispatchEvent(new CustomEvent('hero-stage', { detail: 'about' }));
          } else {
            document.getElementById('about-mobile')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        className={`hidden lg:flex fixed right-6 xl:right-8 bottom-10 z-40 flex-col items-center gap-2 text-[#eae5ec]/55 hover:text-[#c2a4ff] transition-all duration-300 ${
          hideScrollHint ? 'opacity-0 pointer-events-none translate-y-2' : 'opacity-100'
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </>
  );
}
