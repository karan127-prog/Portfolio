import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SplitChars } from './SplitReveal';
import RollLink from './RollLink';
import Magnetic from './Magnetic';

const currentYear = new Date().getFullYear();

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: profile.socials.github },
    { label: 'LinkedIn', href: profile.socials.linkedin },
    { label: 'Instagram', href: profile.socials.instagram },
  ];

  return (
    <footer
      id="contact"
      className="relative pt-28 pb-12 border-t border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[260px] rounded-full bg-[#c2a4ff]/[0.08] blur-[120px]"
      />

      <div className="relative w-[92%] max-w-[1280px] mx-auto space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c2a4ff]">
            Get in Touch
          </p>
          <h2 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-semibold tracking-[-0.035em] leading-[0.95] text-[#eae5ec]">
            <SplitChars text="CONTACT" stagger={0.05} />
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 items-start border-t border-white/[0.08] pt-12">
          {/* Email & Location */}
          <div className="md:col-span-5 space-y-7">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#eae5ec]/45">
                Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-lg sm:text-xl text-[#eae5ec] hover:text-[#c2a4ff] transition-colors break-all"
                >
                  {profile.email}
                </a>
                <Magnetic strength={0.35}>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    title="Copy email"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.03] text-[11px] font-mono text-[#eae5ec]/80 hover:border-[#c2a4ff]/50 hover:text-[#c2a4ff] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#eae5ec]/45">
                Lives In
              </p>
              <p className="text-base text-[#eae5ec]/80">
                {profile.fullLocation}
              </p>
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#eae5ec]/45">
              Social
            </p>
            <div className="flex flex-col">
              {socialLinks.map((social) => (
                <div
                  key={social.label}
                  className="group py-3 border-b border-white/[0.08] flex items-center justify-between text-xl text-[#eae5ec]/88 hover:border-[#c2a4ff]/40 transition-all"
                >
                  <RollLink
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xl text-[#eae5ec]/88"
                  >
                    {social.label}
                  </RollLink>
                  <ArrowUpRight className="w-5 h-5 text-[#eae5ec]/50 group-hover:text-[#c2a4ff] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Meta & Back to top */}
          <div className="md:col-span-3 md:text-right space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#eae5ec]/45">
              Education
            </p>
            <p className="text-sm text-[#eae5ec]/80">
              {profile.university}, Neemrana
              <br />
              <span className="text-[#eae5ec]/55">{profile.degree}</span>
            </p>
            <div className="pt-4">
              <Magnetic strength={0.35}>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    if (window.innerWidth >= 1024) {
                      window.dispatchEvent(new CustomEvent('hero-stage', { detail: 'hero' }));
                    } else {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#c2a4ff] hover:text-white transition-colors px-3 py-2 rounded-full border border-[#c2a4ff]/30 hover:border-[#c2a4ff]/70"
                >
                  Back to Top
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#eae5ec]/45">
          <p>
            © {currentYear} {profile.name}
          </p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
