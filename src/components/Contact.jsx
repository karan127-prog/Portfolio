import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, QrCode, Send } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SplitChars } from './SplitReveal';
import RollLink from './RollLink';
import Magnetic from './Magnetic';
import LiveClock from './LiveClock';
import QRCodeCanvas from './QRCodeCanvas';
import { getDefaultSiteUrl } from '../utils/siteUrl';

const currentYear = new Date().getFullYear();

export default function Contact({ onOpenQR }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    setStatus('sending');

    // If VITE_WEB3FORMS_KEY is configured, submit silently via Web3Forms API
    if (web3Key) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Portfolio Message from ${form.name}`,
            from_name: form.name,
            email: form.email,
            message: form.message,
          }),
        });
        if (!res.ok) throw new Error('Failed');
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // Default zero-config fallback: opens visitor's email client pre-filled
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { label: 'GitHub', href: profile.socials.github },
    { label: 'LinkedIn', href: profile.socials.linkedin },
    { label: 'Instagram', href: profile.socials.instagram },
  ];

  return (
    <footer
      id="contact"
      className="relative z-20 min-h-[100svh] flex items-center pt-24 pb-12 border-t border-white/[0.08] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[260px] rounded-full bg-[#a855f7]/[0.1] blur-[120px]"
      />

      <div className="relative w-[92%] max-w-[1280px] mx-auto space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <p className="font-mono text-xs tracking-[0.28em] uppercase text-[#c084fc]">
            Get in Touch
          </p>
          <h2 className="text-5xl sm:text-6xl lg:text-[4.75rem] font-semibold tracking-[-0.035em] leading-[0.95] text-[#f2eff7]">
            <SplitChars text="CONTACT" stagger={0.05} />
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start border-t border-white/[0.08] pt-10">
          {/* Left: Direct Message Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 rounded-2xl border border-white/[0.1] bg-[#090610]/80 backdrop-blur-sm p-6 sm:p-7 space-y-4"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c084fc]">
              Send a Message
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-mono text-[#f2eff7]/60">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-[#f2eff7] placeholder:text-[#f2eff7]/30 focus:outline-none focus:border-[#c084fc]/60 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-mono text-[#f2eff7]/60">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-[#f2eff7] placeholder:text-[#f2eff7]/30 focus:outline-none focus:border-[#c084fc]/60 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-mono text-[#f2eff7]/60">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Say hi or tell me what you're working on..."
                className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-[#f2eff7] placeholder:text-[#f2eff7]/30 focus:outline-none focus:border-[#c084fc]/60 transition-colors resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Magnetic strength={0.3}>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c084fc] text-[#020204] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#d8b4fe] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {status === 'sent' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Message Ready
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </>
                  )}
                </button>
              </Magnetic>

              {status === 'sent' && (
                <span className="text-xs font-mono text-emerald-400">
                  Thanks for reaching out!
                </span>
              )}
              {status === 'error' && (
                <span className="text-xs font-mono text-rose-400">
                  Couldn&apos;t send. Try emailing me directly.
                </span>
              )}
            </div>
          </form>

          {/* Right: Email, Location, Socials */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f2eff7]/45">
                  Email
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-base text-[#f2eff7] hover:text-[#c084fc] transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                  <Magnetic strength={0.35}>
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/15 bg-white/[0.03] text-[11px] font-mono text-[#f2eff7]/80 hover:border-[#c084fc]/50 hover:text-[#c084fc] transition-colors cursor-pointer"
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

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f2eff7]/45">
                  Lives In
                </p>
                <p className="text-sm text-[#f2eff7]/80">{profile.fullLocation}</p>
              </div>

              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f2eff7]/45">
                  Education
                </p>
                <p className="text-sm text-[#f2eff7]/80">
                  {profile.university}, Neemrana
                  <br />
                  <span className="text-[#f2eff7]/55">{profile.degree}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f2eff7]/45">
                Social
              </p>
              <div className="flex flex-col">
                {socialLinks.map((social) => (
                  <div
                    key={social.label}
                    className="group py-3 border-b border-white/[0.08] flex items-center justify-between text-lg text-[#f2eff7]/88 hover:border-[#c084fc]/40 transition-all"
                  >
                    <RollLink
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-lg text-[#f2eff7]/88"
                    >
                      {social.label}
                    </RollLink>
                    <ArrowUpRight className="w-4.5 h-4.5 text-[#f2eff7]/50 group-hover:text-[#c084fc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.35}>
                  <a
                    href="#top"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#c084fc] hover:text-white transition-colors px-3 py-2 rounded-full border border-[#c084fc]/35 hover:border-[#c084fc]/70"
                  >
                    Back to Top
                    <ArrowUp className="w-3.5 h-3.5" />
                  </a>
                </Magnetic>
              </div>

              {/* Compact Scannable QR Card */}
              <button
                type="button"
                onClick={onOpenQR}
                aria-label="Open full QR code to share or download"
                className="group w-full mt-2 flex items-center gap-4 rounded-2xl border border-[#c084fc]/25 bg-[#090610]/85 p-3.5 hover:border-[#c084fc]/60 transition-colors cursor-pointer text-left"
              >
                <div className="p-1.5 rounded-xl bg-[#f6f2ff] shrink-0">
                  <QRCodeCanvas value={getDefaultSiteUrl()} size={64} />
                </div>
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c084fc]">
                    <QrCode className="w-3 h-3" />
                    Scan Portfolio
                  </p>
                  <p className="text-xs text-[#f2eff7]/70 leading-snug group-hover:text-white transition-colors">
                    Click to open, change URL, or download PNG
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#f2eff7]/50">
          <p>
            © {currentYear} {profile.name}
          </p>
          <LiveClock className="text-xs text-[#c084fc]/85" />
        </div>
      </div>
    </footer>
  );
}
