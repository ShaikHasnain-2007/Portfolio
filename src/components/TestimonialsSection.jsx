import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote:
      "Shaik's technical depth in AI/ML and ability to rapidly prototype during hackathons is genuinely impressive. His CampusX consensus engine showed innovative thinking beyond typical student projects.",
    name: 'HackSRM Mentors',
    role: 'Hackathon Jury Panel',
    color: 'cyan',
  },
  {
    quote:
      'Working with Hasnain on the VOCA platform during Hack The Winter was an incredible experience. His drive to push boundaries and integrate multiple LLM APIs into a cohesive product is remarkable.',
    name: 'Team Stark Industries',
    role: 'Hack The Winter Teammates',
    color: 'fuchsia',
  },
  {
    quote:
      'Hasnain brings a unique combination of creative design sensibility and strong engineering fundamentals. His Unity zombie FPS game demonstrated sophisticated AI pathfinding and state machine architecture.',
    name: 'Game Dev Community',
    role: 'Peer Review',
    color: 'cyan',
  },
  {
    quote:
      'SafeEcho demonstrated real empathy-driven engineering. The sentiment analysis logic and responsive UI showed that Shaik understands both the technical and human sides of software development.',
    name: 'Code to Connect',
    role: 'Hackathon Organizers',
    color: 'fuchsia',
  },
];

export default function TestimonialsSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector('.testimonial-header'),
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
      gsap.fromTo(
        el.querySelector('.testimonial-card-wrapper'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const goTo = (dir) => {
    setDirection(dir);
    setActiveIndex((prev) => {
      if (dir === 1) return (prev + 1) % testimonials.length;
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  const current = testimonials[activeIndex];

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 120 : -120, opacity: 0, scale: 0.96 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir) => ({ x: dir > 0 ? -120 : 120, opacity: 0, scale: 0.96 }),
  };

  return (
    <section
      id="feedback"
      ref={containerRef}
      className="relative w-full bg-transparent py-20 px-4 md:px-12 flex flex-col items-center"
    >
      {/* Background glow */}
      <div className="absolute top-1/3 left-[-10%] w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-[-10%] w-[500px] h-[500px] bg-fuchsia-500/30 rounded-full blur-[120px] pointer-events-none" />

      {/* Oversized index */}
      <div className="absolute right-12 top-8 font-syne font-black text-[120px] leading-none text-white/[0.02] select-none pointer-events-none">
        07
      </div>

      <div className="w-full max-w-4xl relative z-10">
        {/* Header */}
        <div className="testimonial-header text-left mb-12">
          <span className="font-mono text-fuchsia-400 text-xs font-bold tracking-widest uppercase mb-2 inline-flex items-center gap-2">
            // 07. FEEDBACK <span className="animate-twinkle-delay-1 text-fuchsia-300">✦</span>
          </span>
          <h2 className="font-pixel text-3xl sm:text-5xl md:text-6xl text-white mt-2 tracking-wide leading-tight">
            What People{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500">
              Say
            </span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="testimonial-card-wrapper relative min-h-[280px] md:min-h-[240px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="w-full border border-white/[0.09] rounded-3xl bg-[#07070b]/85 backdrop-blur-xl p-8 md:p-10 relative overflow-hidden text-left"
            >
              <div
                className={`absolute top-0 right-0 w-40 h-40 rounded-full blur-[80px] pointer-events-none ${
                  current.color === 'cyan' ? 'bg-cyan-500/15' : 'bg-fuchsia-500/15'
                }`}
              />

              <Quote
                size={32}
                className={`mb-4 ${
                  current.color === 'cyan' ? 'text-cyan-400/35' : 'text-fuchsia-400/35'
                }`}
              />

              <p className="font-serif italic text-base md:text-lg text-white/90 leading-relaxed mb-6 relative z-10 font-light">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 relative z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                    current.color === 'cyan'
                      ? 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/20'
                      : 'bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20'
                  }`}
                >
                  {current.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-syne font-bold text-sm text-white">{current.name}</h4>
                  <span className="font-satoshi text-xs text-white/50">{current.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > activeIndex ? 1 : -1);
                  setActiveIndex(i);
                }}
                className={`h-2 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
                  i === activeIndex ? 'bg-cyan-400 w-6' : 'bg-white/20 hover:bg-white/40 w-2'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => goTo(-1)}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:border-cyan-400/40 hover:bg-cyan-500/5 flex items-center justify-center text-white/60 hover:text-cyan-400 transition-[border-color,background-color,color] duration-200 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => goTo(1)}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:border-cyan-400/40 hover:bg-cyan-500/5 flex items-center justify-center text-white/60 hover:text-cyan-400 transition-[border-color,background-color,color] duration-200 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
