import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SplitChars } from './SplitReveal';
import Magnetic from './Magnetic';

const CINEMA_EASE = [0.22, 1, 0.36, 1];

export default function HeroAboutStage({ ready = true }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isWide, setIsWide] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const wrapperRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useEffect(() => {
    const onResize = () => setIsWide(window.innerWidth >= 1024);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Scroll-reactive orbital speed: rings spin faster while scrolling, calm back smoothly
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId;
    let angle1 = 0;
    let angle2 = 0;
    let lastScrollY = window.scrollY;
    let boost = 0;

    const onScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      boost = Math.min(8, boost + delta * 0.045);
    };

    const tick = () => {
      boost *= 0.94;
      angle1 += 0.55 + boost * 0.9;
      angle2 -= 0.38 + boost * 0.65;
      if (ring1Ref.current) ring1Ref.current.style.transform = `rotate(${angle1}deg)`;
      if (ring2Ref.current) ring2Ref.current.style.transform = `rotate(${angle2}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  // Native compositor-friendly scroll tracking across Page 1 (0) -> Page 2 (0.5) -> Page 3 (1.0)
  // ZERO wheel blocking, ZERO scroll traps — impossible to get stuck!
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });

  // Desktop: orb glides Center (0vw) -> Left (-27vw) cleanly, then fades out entering Page 3
  const orbXWide = useTransform(scrollYProgress, [0, 0.48, 0.85], ['0vw', '-27vw', '-27vw']);
  const orbYWide = useTransform(scrollYProgress, [0, 0.48, 0.95], ['0vh', '0vh', '-14vh']);
  const orbScaleWide = useTransform(scrollYProgress, [0, 0.48, 0.95], [1, 0.9, 0.82]);

  // Mobile/Tablet: orb glides Center-Up (-8svh) -> Top Header (-31svh), then fades out
  const orbYMobile = useTransform(scrollYProgress, [0, 0.48, 0.95], ['-8svh', '-31svh', '-44svh']);
  const orbScaleMobile = useTransform(scrollYProgress, [0, 0.48, 0.95], [0.92, 0.62, 0.52]);

  const orbOpacity = useTransform(scrollYProgress, [0, 0.56, 0.86], [1, 1, 0]);

  // Subtle interactive 3D sphere tilt on pointer move
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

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
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative"
    >
      {/* STICKY SHARED 3D GLASS ORB LAYER — smoothly glides from Page 1 -> Page 2 */}
      <div className="pointer-events-none sticky top-0 z-20 h-[100svh] -mb-[100svh] flex items-center justify-center overflow-hidden [perspective:1400px]">
        <motion.div
          style={{
            x: isWide ? orbXWide : '0vw',
            y: isWide ? orbYWide : orbYMobile,
            scale: isWide ? orbScaleWide : orbScaleMobile,
            opacity: orbOpacity,
          }}
          className="relative flex items-center justify-center will-change-transform"
        >
          {/* Deep ambient purple sphere aura */}
          <div
            aria-hidden="true"
            className="absolute w-[clamp(300px,42vw,560px)] h-[clamp(300px,42vw,560px)] rounded-full blur-[110px] opacity-65"
            style={{
              background:
                'radial-gradient(circle, rgba(147,51,234,0.45) 0%, rgba(76,29,149,0.2) 48%, transparent 72%)',
            }}
          />

          {/* 3D Tilted Gyroscopic Outer Ring 1 (scroll-reactive speed) */}
          <div
            aria-hidden="true"
            style={{ transform: 'rotateX(70deg) rotateZ(-16deg)' }}
            className="absolute w-[clamp(270px,34vw,490px)] h-[clamp(270px,34vw,490px)] rounded-full border border-[#c084fc]/35 shadow-[0_0_24px_rgba(168,85,247,0.35)]"
          >
            <span ref={ring1Ref} className="absolute inset-0 block will-change-transform">
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#e9d5ff] shadow-[0_0_20px_rgba(192,132,252,1),0_0_40px_rgba(124,58,237,0.85)]" />
            </span>
          </div>

          {/* 3D Tilted Gyroscopic Outer Ring 2 (scroll-reactive cross-orbit) */}
          <div
            aria-hidden="true"
            style={{ transform: 'rotateX(68deg) rotateY(28deg)' }}
            className="absolute w-[clamp(250px,31vw,450px)] h-[clamp(250px,31vw,450px)] rounded-full border border-white/[0.16]"
          >
            <span ref={ring2Ref} className="absolute inset-0 block will-change-transform">
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#c084fc] shadow-[0_0_16px_rgba(168,85,247,0.95)]" />
            </span>
          </div>

          {/* Main 3D Glass Sphere Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 18 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.88, y: 18 }}
            transition={{ duration: 0.8, delay: 0.1, ease: CINEMA_EASE }}
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
            className="relative w-[clamp(210px,24vw,380px)] aspect-square rounded-full"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full rounded-full overflow-hidden bg-[#020204] border border-[#d8b4fe]/45 shadow-[0_28px_70px_-10px_rgba(0,0,0,0.92),0_0_65px_rgba(139,92,246,0.42),inset_0_0_32px_rgba(168,85,247,0.3)]"
            >
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                className="w-full h-full object-cover object-[50%_18%] scale-[1.03]"
              />
              {/* 3D Spherical Rim Shading */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 32% 24%, rgba(255,255,255,0.14) 0%, rgba(192,132,252,0.04) 26%, rgba(4,2,10,0.18) 64%, rgba(2,1,6,0.72) 96%)',
                }}
              />
              {/* Specular Glass Highlight Arc */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[7%] left-[12%] w-[42%] h-[22%] rounded-full -rotate-24 blur-[6px] opacity-60"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(216,180,254,0.18) 55%, transparent 100%)',
                }}
              />
              {/* Inner Bounce Reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_-14px_-18px_36px_rgba(124,58,237,0.45),inset_10px_12px_26px_rgba(255,255,255,0.22)]"
              />
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[62%] h-5 rounded-full bg-[#9333ea]/35 blur-xl"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* PAGE 1: Hero */}
      <section
        id="top"
        className="relative z-30 h-[100svh] flex items-center justify-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grain-overlay opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_20%,transparent_100%)]"
        />

        <div className="relative w-[92%] max-w-[1600px] mx-auto flex flex-col lg:grid lg:grid-cols-12 items-center justify-between gap-6 lg:gap-0 h-full lg:h-auto pt-24 pb-10 lg:py-0">
          {/* Top / Left: Name */}
          <div className="lg:col-span-4 text-center lg:text-left space-y-2 lg:space-y-3">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-xs sm:text-sm lg:text-base tracking-[0.26em] uppercase text-[#c084fc] font-light"
            >
              Hello! I&apos;m
            </motion.p>
            <h1 className="text-[clamp(2.35rem,5.5vw,5.25rem)] font-semibold tracking-[-0.03em] leading-[0.94] text-[#f2eff7] flex flex-row lg:flex-col items-center lg:items-start justify-center gap-x-2.5">
              {ready && (
                <>
                  <SplitChars text={profile.firstName} immediate delay={0.1} stagger={0.045} />
                  <SplitChars
                    text={profile.lastName}
                    immediate
                    delay={0.24}
                    stagger={0.045}
                    className="font-light text-[#f2eff7]/90"
                  />
                </>
              )}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="pt-1 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-[#f2eff7]/55"
            >
              {profile.university}, Neemrana · {profile.graduationYear}
            </motion.p>
          </div>

          <div className="flex-1 lg:flex-none lg:col-span-4 min-h-[220px] sm:min-h-[260px] lg:min-h-0" />

          {/* Bottom / Right: Rotating role + View Work CTA */}
          <div className="lg:col-span-4 text-center lg:text-right space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="text-xs sm:text-sm lg:text-base tracking-[0.22em] uppercase text-[#c084fc] font-light"
            >
              A Computer Science
            </motion.p>
            <div className="relative h-14 sm:h-16 lg:h-20 overflow-hidden flex items-center justify-center lg:justify-end">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.rotatingRoles[roleIndex]}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.42, ease: CINEMA_EASE }}
                  className="inline-block text-[clamp(2rem,4.4vw,4.25rem)] font-semibold tracking-[-0.03em] text-[#f2eff7]"
                >
                  {profile.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="pt-2 lg:pt-4 flex items-center justify-center lg:justify-end"
            >
              <Magnetic strength={0.38}>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#c084fc]/50 bg-[#a855f7]/15 text-xs font-medium tracking-[0.16em] uppercase text-[#f5efff] hover:bg-[#c084fc] hover:text-[#020204] transition-all duration-300"
                >
                  View Work
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PAGE 2: About Me — orb lands cleanly beside it */}
      <section
        id="about"
        className="relative z-30 h-[100svh] flex items-end lg:items-center pb-12 sm:pb-16 lg:pb-0"
      >
        <div className="w-[92%] max-w-[1600px] mx-auto grid lg:grid-cols-12 items-center">
          <div className="hidden lg:block lg:col-span-5" />
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.65, ease: CINEMA_EASE }}
            className="lg:col-span-7 lg:pl-6 xl:pl-12 space-y-4 sm:space-y-6 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c084fc]">
                About Me
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#f2eff7]/55 leading-relaxed">
                Living in {profile.location}
                <span className="hidden sm:inline"> · </span>
                <br className="sm:hidden" />
                Studying in {profile.universityLocation}
              </p>
            </div>

            <h2 className="text-xl sm:text-3xl xl:text-[2.6rem] font-light leading-[1.22] tracking-[-0.02em] text-[#f2eff7]">
              {profile.aboutHeadline}
            </h2>

            <p className="text-sm sm:text-base xl:text-[17px] leading-relaxed text-[#f2eff7]/70">
              {profile.aboutBody}
            </p>

            <div className="pt-4 grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/[0.1]">
              <div>
                <p className="text-2xl sm:text-3xl xl:text-4xl font-semibold text-[#f2eff7]">06</p>
                <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#c084fc]/90">
                  Projects
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl xl:text-4xl font-semibold text-[#f2eff7]">04</p>
                <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#c084fc]/90">
                  Live Sites
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl xl:text-4xl font-semibold text-[#f2eff7]">2029</p>
                <p className="mt-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#c084fc]/90">
                  B.Tech CS
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5">
              <Magnetic strength={0.35}>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#c084fc]/50 bg-[#a855f7]/15 text-xs font-medium tracking-[0.16em] uppercase text-[#f5efff] hover:bg-[#c084fc] hover:text-[#020204] transition-all duration-300"
                >
                  Explore More
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
              <a
                href="#top"
                className="text-xs font-mono uppercase tracking-[0.16em] text-[#f2eff7]/55 hover:text-[#c084fc] transition-colors"
              >
                ↑ Back to Intro
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
