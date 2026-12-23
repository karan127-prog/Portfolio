import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SplitChars } from './SplitReveal';
import Magnetic from './Magnetic';

const CINEMA_EASE = [0.22, 1, 0.36, 1];
const SLIDE_DURATION = 0.92;
const WHEEL_LOCK_MS = 1050;

export default function HeroAboutStage({ ready = true, onPageChange }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [page, setPage] = useState(0); // 0 = Hero, 1 = About
  const lockRef = useRef(false);
  const pageRef = useRef(0);
  const lastWheelAtRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const arrivedAtTopRef = useRef(0);

  const commitPage = useCallback(
    (nextPage) => {
      pageRef.current = nextPage;
      setPage(nextPage);
      onPageChange?.(nextPage);
    },
    [onPageChange]
  );

  const goToPage = useCallback(
    (nextPage) => {
      if (lockRef.current || nextPage === pageRef.current) return;
      lockRef.current = true;
      commitPage(nextPage);
      setTimeout(() => {
        lockRef.current = false;
      }, WHEEL_LOCK_MS);
    },
    [commitPage]
  );

  // Desktop: Rock-solid one-gesture transition — NEVER skips Page 2
  useEffect(() => {
    const isDesktop = () => window.innerWidth >= 1024;

    const handleWheel = (e) => {
      if (!isDesktop()) return;

      const now = performance.now();
      const timeSinceWheel = now - lastWheelAtRef.current;
      lastWheelAtRef.current = now;

      // Always absorb stray momentum ticks while Hero <-> About transition is running
      if (lockRef.current) {
        e.preventDefault();
        return;
      }

      // Near the top zone (<= 80px), strictly enforce Hero <-> About order
      if (window.scrollY <= 80) {
        if (pageRef.current === 0 && e.deltaY > 6) {
          e.preventDefault();
          if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
          goToPage(1);
          return;
        }

        if (pageRef.current === 1 && e.deltaY < -6) {
          // Absorb residual upward momentum right after returning to top from lower sections
          if (now - arrivedAtTopRef.current < 550) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
          goToPage(0);
          return;
        }

        // Prevent rapid tail-end momentum from accidentally firing past Page 2
        if (pageRef.current === 1 && e.deltaY > 6 && timeSinceWheel < 70 && window.scrollY === 0) {
          // Only let deliberate new downward scroll continue into Capabilities
          return;
        }
      }
    };

    const handleStageEvent = (e) => {
      if (!isDesktop()) return;
      if (e.detail === 'about') {
        if (window.scrollY > 10) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setTimeout(() => goToPage(1), 240);
        } else {
          goToPage(1);
        }
      } else if (e.detail === 'hero') {
        if (window.scrollY > 10) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setTimeout(() => goToPage(0), 240);
        } else {
          goToPage(0);
        }
      }
    };

    // Silently set stage to About when user jumps directly to a lower section
    const handleSilentEvent = (e) => {
      if (!isDesktop()) return;
      commitPage(e.detail === 0 ? 0 : 1);
    };

    // If user scrolls below Hero stage (e.g. clicking View Work), keep stage on About
    // so scrolling back up always shows Page 2 first before Page 1
    const handleScroll = () => {
      if (!isDesktop()) return;
      const y = window.scrollY;
      // Record when scrolling returns to top so leftover momentum stops cleanly on Page 2
      if (lastScrollYRef.current > 20 && y <= 20) {
        arrivedAtTopRef.current = performance.now();
      }
      lastScrollYRef.current = y;

      if (y > window.innerHeight * 0.4 && pageRef.current === 0) {
        commitPage(1);
      }
    };

    const handleKeyDown = (e) => {
      if (!isDesktop() || window.scrollY > 20) return;
      if (e.key === 'ArrowDown' && pageRef.current === 0) {
        e.preventDefault();
        goToPage(1);
      } else if (e.key === 'ArrowUp' && pageRef.current === 1) {
        e.preventDefault();
        goToPage(0);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hero-stage', handleStageEvent);
    window.addEventListener('hero-stage-silent', handleSilentEvent);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hero-stage', handleStageEvent);
      window.removeEventListener('hero-stage-silent', handleSilentEvent);
    };
  }, [goToPage, commitPage]);

  // Subtle mouse-reactive 3D tilt on the portrait
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <>
      {/* Desktop: Single full-viewport stage — one gentle scroll glides Page 1 <-> Page 2 */}
      <section
        id="top"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="hidden lg:flex relative h-[100svh] items-center justify-center overflow-hidden [perspective:1200px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grain-overlay opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_20%,transparent_100%)]"
        />

        {/* Orbiting halo glow traveling seamlessly with the portrait */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: page === 1 ? '-27vw' : '0vw',
            scale: page === 1 ? 0.86 : 1,
          }}
          transition={{ duration: SLIDE_DURATION, ease: CINEMA_EASE }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#9b6dff]/[0.2] blur-[135px]" />
          <div className="relative w-[440px] h-[440px] rounded-full border border-[#c2a4ff]/[0.16]">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 block"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#c2a4ff] shadow-[0_0_16px_rgba(194,164,255,0.9)]" />
            </motion.span>
          </div>
        </motion.div>

        {/* SINGLE portrait gliding seamlessly from center -> left */}
        <motion.div
          animate={{
            x: page === 1 ? '-27vw' : '0vw',
            scale: page === 1 ? 0.92 : 1,
          }}
          transition={{ duration: SLIDE_DURATION, ease: CINEMA_EASE }}
          className="pointer-events-none absolute z-20 flex items-center justify-center will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
            transition={{ duration: 0.75, delay: 0.12, ease: CINEMA_EASE }}
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
            className="relative w-[360px] xl:w-[410px] aspect-[4/4.6]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#c2a4ff]/28 via-transparent to-[#7c4dff]/22 blur-2xl"
            />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="relative z-10 w-full h-full object-cover object-top studio-portrait-mask drop-shadow-[0_0_65px_rgba(194,164,255,0.28)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-[#0b080c] via-[#0b080c]/60 to-transparent"
            />
          </motion.div>
        </motion.div>

        {/* PAGE 1: Hero Typography */}
        <div
          className={`relative z-30 w-[92%] max-w-[1440px] mx-auto grid grid-cols-12 items-center ${
            page === 0 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <motion.div
            animate={{
              x: page === 1 ? -60 : 0,
              opacity: page === 1 ? 0 : 1,
            }}
            transition={{ duration: SLIDE_DURATION * 0.65, ease: CINEMA_EASE }}
            className="col-span-4 space-y-3 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-sm sm:text-base tracking-[0.26em] uppercase text-[#c2a4ff] font-light"
            >
              Hello! I&apos;m
            </motion.p>
            <h1 className="text-5xl xl:text-[5rem] font-semibold tracking-[-0.03em] leading-[0.94] text-[#eae5ec] flex flex-col">
              {ready && (
                <>
                  <SplitChars text={profile.firstName} immediate delay={0.1} stagger={0.045} />
                  <SplitChars
                    text={profile.lastName}
                    immediate
                    delay={0.24}
                    stagger={0.045}
                    className="font-light text-[#eae5ec]/90"
                  />
                </>
              )}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="pt-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#eae5ec]/55"
            >
              {profile.university}, Neemrana · {profile.graduationYear}
            </motion.p>
          </motion.div>

          <div className="col-span-4" />

          <motion.div
            animate={{
              x: page === 1 ? 60 : 0,
              opacity: page === 1 ? 0 : 1,
            }}
            transition={{ duration: SLIDE_DURATION * 0.65, ease: CINEMA_EASE }}
            className="col-span-4 text-right space-y-2 will-change-transform"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="text-sm sm:text-base tracking-[0.22em] uppercase text-[#c2a4ff] font-light"
            >
              A Computer Science
            </motion.p>
            <div className="relative h-16 xl:h-[5rem] overflow-hidden flex items-center justify-end">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.rotatingRoles[roleIndex]}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.42, ease: CINEMA_EASE }}
                  className="inline-block text-5xl xl:text-[4.1rem] font-semibold tracking-[-0.03em] text-[#eae5ec]"
                >
                  {profile.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-4 flex items-center justify-end gap-4"
            >
              <Magnetic strength={0.38}>
                <a
                  href="#work"
                  onClick={() => commitPage(1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#c2a4ff]/45 bg-[#c2a4ff]/10 text-xs font-medium tracking-[0.16em] uppercase text-[#eae5ec] hover:bg-[#c2a4ff] hover:text-[#0b080c] transition-all duration-300"
                >
                  View Work
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.32}>
                <a
                  href="#contact"
                  onClick={() => commitPage(1)}
                  className="text-xs font-medium tracking-[0.16em] uppercase text-[#eae5ec]/65 hover:text-[#c2a4ff] underline underline-offset-4 decoration-white/20 hover:decoration-[#c2a4ff] px-1 py-2"
                >
                  Let&apos;s Talk
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>

        {/* PAGE 2: About Me slides effortlessly in beside the photo */}
        <motion.div
          id="about"
          animate={{
            x: page === 1 ? 0 : 48,
            opacity: page === 1 ? 1 : 0,
          }}
          transition={{
            duration: SLIDE_DURATION * 0.85,
            delay: page === 1 ? 0.16 : 0,
            ease: CINEMA_EASE,
          }}
          className={`absolute inset-0 z-30 flex items-center will-change-transform ${
            page === 1 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="w-[92%] max-w-[1440px] mx-auto grid grid-cols-12 items-center">
            <div className="col-span-5" />
            <div className="col-span-7 pl-4 xl:pl-10 space-y-7 max-w-2xl">
              <div className="space-y-2">
                <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c2a4ff]">
                  About Me
                </p>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#eae5ec]/50">
                  Living in {profile.location} · Studying in {profile.universityLocation}
                </p>
              </div>

              <h2 className="text-3xl xl:text-[2.6rem] font-light leading-[1.2] tracking-[-0.02em] text-[#eae5ec]">
                {profile.aboutHeadline}
              </h2>

              <p className="text-base xl:text-[17px] leading-relaxed text-[#eae5ec]/68">
                {profile.aboutBody}
              </p>

              <div className="pt-5 grid grid-cols-3 gap-6 border-t border-white/[0.1]">
                <div>
                  <p className="text-3xl xl:text-4xl font-semibold text-[#eae5ec]">06</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2a4ff]/85">
                    GitHub Projects
                  </p>
                </div>
                <div>
                  <p className="text-3xl xl:text-4xl font-semibold text-[#eae5ec]">04</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2a4ff]/85">
                    Live Deployed
                  </p>
                </div>
                <div>
                  <p className="text-3xl xl:text-4xl font-semibold text-[#eae5ec]">2029</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#c2a4ff]/85">
                    B.Tech CS Grad
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-5">
                <Magnetic strength={0.35}>
                  <a
                    href="#capabilities"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#c2a4ff]/45 bg-[#c2a4ff]/10 text-xs font-medium tracking-[0.16em] uppercase text-[#eae5ec] hover:bg-[#c2a4ff] hover:text-[#0b080c] transition-all duration-300"
                  >
                    Explore More
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </Magnetic>
                <button
                  type="button"
                  onClick={() => goToPage(0)}
                  className="text-xs font-mono uppercase tracking-[0.16em] text-[#eae5ec]/50 hover:text-[#c2a4ff] transition-colors cursor-pointer"
                >
                  ↑ Back to Intro
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Mobile / Tablet: Clean stacked Hero + About */}
      <div className="lg:hidden">
        <section className="relative min-h-[100svh] flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full bg-[#9b6dff]/[0.2] blur-[110px]"
          />
          <div className="relative w-[260px] sm:w-[320px] aspect-[4/4.6] mb-6">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="w-full h-full object-cover object-top studio-portrait-mask drop-shadow-[0_0_45px_rgba(194,164,255,0.25)]"
            />
          </div>
          <div className="relative text-center space-y-3">
            <p className="text-xs tracking-[0.26em] uppercase text-[#c2a4ff]">
              Hello! I&apos;m
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[0.95] text-[#eae5ec]">
              {profile.firstName}{' '}
              <span className="font-light">{profile.lastName}</span>
            </h1>
            <p className="text-sm tracking-[0.2em] uppercase text-[#eae5ec]/75">
              CS {profile.rotatingRoles[roleIndex]}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#eae5ec]/50 pt-1">
              {profile.university}, Neemrana · Living in {profile.location}
            </p>
            <div className="pt-4 flex items-center justify-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#c2a4ff]/45 bg-[#c2a4ff]/10 text-xs font-medium tracking-[0.16em] uppercase text-[#eae5ec]"
              >
                View Work
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        <section id="about-mobile" className="py-20 px-6 border-t border-white/[0.06] space-y-6">
          <div className="space-y-1.5">
            <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c2a4ff]">
              About Me
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#eae5ec]/50">
              Living in {profile.location} · Studying in {profile.universityLocation}
            </p>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light leading-[1.25] text-[#eae5ec]">
            {profile.aboutHeadline}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#eae5ec]/68">
            {profile.aboutBody}
          </p>
        </section>
      </div>
    </>
  );
}
