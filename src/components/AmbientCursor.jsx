import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function AmbientCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 220, damping: 28 });
  const ringY = useSpring(mouseY, { stiffness: 220, damping: 28 });
  const glowX = useSpring(mouseX, { stiffness: 65, damping: 22 });
  const glowY = useSpring(mouseY, { stiffness: 65, damping: 22 });

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (target instanceof Element && target.closest('a, button, [data-cursor="hover"]')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerover', handleOver, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerover', handleOver);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <>
      {/* Ambient soft lavender spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none fixed top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[#c2a4ff]/[0.07] blur-[95px]"
      />
      {/* Crisp trailing cursor ring */}
      <motion.div
        aria-hidden="true"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 56 : 26,
          height: hovering ? 56 : 26,
          backgroundColor: hovering ? 'rgba(194, 164, 255, 0.14)' : 'rgba(194, 164, 255, 0)',
          borderColor: hovering ? 'rgba(194, 164, 255, 0.85)' : 'rgba(194, 164, 255, 0.5)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[1px]"
      />
      {/* Precision center dot */}
      <motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed top-0 left-0 z-[91] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#c2a4ff]"
      />
    </>
  );
}
