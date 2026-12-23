import { motion } from 'framer-motion';

export function SplitChars({
  text,
  className = '',
  delay = 0,
  stagger = 0.032,
  immediate = false,
}) {
  const chars = Array.from(text);

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const charVariant = {
    hidden: { y: '115%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.62,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.35 } })}
      className={`inline-flex flex-wrap ${className}`}
      aria-label={text}
    >
      {chars.map((char, idx) => (
        <span key={`${char}-${idx}`} className="inline-block overflow-hidden py-[0.04em]">
          <motion.span variants={charVariant} className="inline-block" aria-hidden="true">
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function SplitLines({ lines, className = '', delay = 0 }) {
  return (
    <div className={className}>
      {lines.map((line, idx) => (
        <div key={idx} className="overflow-hidden">
          <motion.div
            initial={{ y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: delay + idx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
