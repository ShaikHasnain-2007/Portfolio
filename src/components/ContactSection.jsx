import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Sparkles } from 'lucide-react';
import MagneticElement from './MagneticElement';

const BRIEF_TOPICS = [
  'AI/ML Collaboration',
  'Full-Stack / FastAPI',
  'Unity / WebXR',
  'Hackathon Team',
  'Internship / Role',
];

const BRIEF_PREFIX_REGEX = /^\[Brief Focus:[^\]]*\]\n*/;

export default function ContactSection() {
  const sectionRef = useRef(null);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formText, setFormText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const panel = el.querySelector('.contact-panel');
      const header = el.querySelector('.contact-header');
      if (header) {
        gsap.fromTo(
          header,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
              once: true,
            },
          }
        );
      }
      if (panel) {
        gsap.fromTo(
          panel,
          { y: 45, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            delay: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none none',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) => {
      const next = prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic];

      setFormText((currentMsg) => {
        const stripped = currentMsg.replace(BRIEF_PREFIX_REGEX, '');
        if (next.length === 0) {
          return stripped;
        }
        const prefix = `[Brief Focus: ${next.join(' · ')}]\n\n`;
        return prefix + stripped;
      });

      return next;
    });
  };

  const handleCopyEmail = async () => {
    const email = 'shaikhasnain2007@gmail.com';
    let didCopy = false;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, email.length);
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        // Clipboard access blocked by browser policy
      }
    }

    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    setCopied(true);
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (botcheck) {
      setFormError('Spam detected. Message dropped.');
      return;
    }

    const lastSent = localStorage.getItem('lastSentMessage');
    if (lastSent && Date.now() - parseInt(lastSent, 10) < 60000) {
      setFormError('Please wait a minute before sending another message.');
      return;
    }

    const trimmedEmail = formEmail.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address (e.g. name@example.com).');
      return;
    }

    if (!formText.trim()) {
      setFormError('Please select a brief topic or write a message before sending.');
      return;
    }

    setIsSubmitting(true);
    setFormError('');

    try {
      const apiKey =
        import.meta.env.VITE_WEB3FORMS_KEY || '7f6e89bf-60c1-438b-a4a0-5032643aa3b3';
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: apiKey,
          name: formName.trim().slice(0, 80) || 'Anonymous Portfolio Visitor',
          email: trimmedEmail.slice(0, 100) || 'no-reply@portfolio.com',
          message: formText.trim().slice(0, 1200),
          subject: selectedTopics.length
            ? `Portfolio Brief [${selectedTopics.join(', ')}] — Shaik Hasnain`
            : 'New Message from Shaik Hasnain Portfolio',
          botcheck: botcheck,
        }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('lastSentMessage', Date.now().toString());
        setIsSubmitted(true);
        setFormText('');
        setFormName('');
        setFormEmail('');
        setSelectedTopics([]);
        setTimeout(() => {
          setIsSubmitted(false);
        }, 4500);
      } else {
        setFormError(
          data.message?.includes('Access Key') || data.message?.includes('Form ID')
            ? 'Access Key not configured. Please add your free key to .env or email directly.'
            : data.message || 'Failed to send message. Please try again.'
        );
      }
    } catch (err) {
      console.error('Web3Forms submission failed:', err);
      setFormError(
        'Connection issue. You can also reach me directly at shaikhasnain2007@gmail.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-transparent py-24 px-4 md:px-12 flex flex-col items-center"
    >
      {/* Ambient theme glows */}
      <div className="absolute top-1/4 left-[-10%] w-[520px] h-[520px] bg-cyan-500/25 rounded-full blur-[135px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[520px] h-[520px] bg-fuchsia-500/25 rounded-full blur-[135px] pointer-events-none" />

      {/* Oversized index */}
      <div className="absolute left-12 top-8 font-syne font-black text-[120px] leading-none text-white/[0.02] select-none pointer-events-none">
        08
      </div>

      <div className="w-full max-w-7xl relative z-10">
        {/* Header */}
        <div className="contact-header text-left mb-12">
          <span className="font-mono text-cyan-400 text-xs font-bold tracking-widest uppercase mb-2 inline-flex items-center gap-2">
            // 08. CONTACT <span className="animate-twinkle text-cyan-300">✦</span>
          </span>
          <h2 className="font-pixel text-3xl sm:text-5xl md:text-6xl text-white mt-2 tracking-wide leading-tight">
            Let&apos;s Build{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500">
              Together
            </span>
          </h2>
          <p className="font-serif italic text-base md:text-lg text-white/75 max-w-xl mt-3 leading-relaxed tracking-wide">
            Select your collaboration tracks or send a direct engineering brief—whether it&apos;s
            multi-LLM systems, FastAPI inference backends, or spatial WebXR.
          </p>
        </div>

        {/* 2-Column Dark Glassmorphic Contact Panel */}
        <div className="contact-panel relative rounded-3xl border border-white/[0.09] bg-[#07070b]/85 backdrop-blur-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
          {/* Top hairline specular border */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
          {/* Bottom-right theme ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(460px circle at 96% 96%, rgba(var(--fuchsia-rgb), 0.16), transparent 65%), radial-gradient(380px circle at 6% 12%, rgba(var(--cyan-rgb), 0.08), transparent 65%)',
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10">
            {/* LEFT COLUMN: Quick Brief Selector */}
            <div className="lg:col-span-5 p-6 sm:p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col justify-between gap-8 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-5">
                  <Sparkles size={12} className="text-cyan-400" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/75">
                    Quick Brief Builder
                  </span>
                </div>

                <h3 className="font-syne font-bold text-xl sm:text-2xl text-white tracking-tight mb-2">
                  What are we building?
                </h3>
                <p className="font-satoshi text-xs sm:text-sm text-white/55 leading-relaxed mb-6">
                  Tap one or more topics to pre-fill your message brief automatically.
                </p>

                {/* Clickable Pill Chips */}
                <div className="flex flex-wrap gap-2.5" role="group" aria-label="Quick Brief Topics">
                  {BRIEF_TOPICS.map((topic) => {
                    const isSelected = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        aria-pressed={isSelected}
                        className={`group relative rounded-full px-3.5 py-2 text-xs font-syne font-semibold tracking-wide transition-[transform,box-shadow,color,background-color] duration-200 cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? 'text-white shadow-[0_0_20px_rgba(var(--cyan-rgb),0.28)]'
                            : 'bg-white/[0.03] border border-white/10 text-white/65 hover:text-white hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                        style={
                          isSelected
                            ? {
                                background:
                                  'linear-gradient(#0b0c12, #0b0c12) padding-box, linear-gradient(135deg, var(--color-cyan-hex), var(--color-fuchsia-hex)) border-box',
                                border: '1px solid transparent',
                              }
                            : undefined
                        }
                      >
                        <span
                          className={`text-[11px] font-mono transition-transform duration-200 ${
                            isSelected ? 'text-cyan-400' : 'text-white/40 group-hover:text-cyan-400'
                          }`}
                        >
                          {isSelected ? '✓' : '+'}
                        </span>
                        <span>{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Info Footer inside Left Col */}
              <div className="pt-6 border-t border-white/[0.07] flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <a
                    href="mailto:shaikhasnain2007@gmail.com"
                    className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-satoshi text-white/75 hover:text-cyan-400 transition-colors"
                  >
                    <span className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                      <Mail size={14} />
                    </span>
                    <span>shaikhasnain2007@gmail.com</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-mono uppercase tracking-wider transition-[color,border-color,background-color,box-shadow] duration-200 cursor-pointer ${
                      copied
                        ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.28)] animate-pulse'
                        : 'bg-white/[0.04] border-white/10 hover:border-cyan-400/40 text-white/60 hover:text-white'
                    }`}
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <span>COPIED ✓</span>
                    ) : (
                      <>
                        <Copy size={11} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-white/45 font-satoshi">
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={13} className="text-fuchsia-400" />
                    SRM University AP • Andhra Pradesh, India
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Recessed Glass Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 relative">
              <form onSubmit={handleFormSubmit} className="relative z-10 flex flex-col gap-5 text-left">
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: 'none' }}
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/50"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={80}
                      placeholder="Your Name (Optional)"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="bg-black/65 border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-cyan-400/70 focus:bg-black/85 focus:shadow-[0_0_20px_rgba(var(--cyan-rgb),0.18)] outline-none transition-[border-color,background-color,box-shadow] duration-200 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/50"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      maxLength={100}
                      placeholder="you@domain.com (Optional)"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="bg-black/65 border border-white/[0.09] rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:border-cyan-400/70 focus:bg-black/85 focus:shadow-[0_0_20px_rgba(var(--cyan-rgb),0.18)] outline-none transition-[border-color,background-color,box-shadow] duration-200 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-text"
                      className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/50"
                    >
                      Project Brief / Message
                    </label>
                    <span className="font-mono text-[10px] text-white/30">
                      {formText.length}/1200
                    </span>
                  </div>
                  <textarea
                    id="contact-text"
                    rows={5}
                    maxLength={1200}
                    placeholder="Share your idea, timeline, or role details..."
                    value={formText}
                    onChange={(e) => setFormText(e.target.value)}
                    className="w-full bg-black/65 border border-white/[0.09] rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/30 focus:border-cyan-400/70 focus:bg-black/85 focus:shadow-[0_0_20px_rgba(var(--cyan-rgb),0.18)] outline-none transition-[border-color,background-color,box-shadow] duration-200 resize-none shadow-[inset_0_2px_8px_rgba(0,0,0,0.65)] leading-relaxed"
                  />
                </div>

                {formError && (
                  <span className="text-rose-400 text-xs font-satoshi block">{formError}</span>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <span className="font-satoshi text-xs text-white/40">
                    Typically responds within 24 hours.
                  </span>

                  <MagneticElement>
                    <button
                      type="submit"
                      disabled={isSubmitting || isSubmitted}
                      className="group relative bg-white text-black hover:bg-cyan-400 hover:text-black disabled:bg-white/20 disabled:text-white/40 disabled:pointer-events-none transition-[background-color,color,transform,box-shadow] duration-200 font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2.5 text-xs sm:text-sm font-syne uppercase tracking-wider shadow-[0_8px_28px_rgba(255,255,255,0.12)] hover:shadow-[0_10px_30px_rgba(var(--cyan-rgb),0.35)] cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Transmitting...' : 'Send Message'}</span>
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-200 group-hover:rotate-45"
                      />
                    </button>
                  </MagneticElement>
                </div>
              </form>

              {/* Success Overlay Slide-in */}
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/90 to-cyan-950/90 backdrop-blur-xl z-30 flex flex-col justify-center items-start px-8 sm:px-12 text-left"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center text-cyan-400 mb-4">
                      <Check size={20} />
                    </div>
                    <h3 className="font-pixel text-2xl md:text-3xl font-bold text-cyan-400">
                      Message Transmitted!
                    </h3>
                    <p className="font-satoshi text-sm text-white/75 mt-2 max-w-md leading-relaxed">
                      Thank you for reaching out. Your brief has been delivered and I&apos;ll get
                      back to you shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
