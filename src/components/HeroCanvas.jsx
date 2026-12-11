import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Mail, ChevronDown, Brain, Gamepad2, Code2 } from 'lucide-react';
import SplitText from './SplitText';
import FluidHeroBackground from './FluidHeroBackground';
import baseBgImg from './Yellow.jpeg';
import revealBgImg from './Blue.jpeg';

const ROLES = [
  { title: 'AI & ML Engineer', icon: Brain },
  { title: 'Unity 3D Game Dev', icon: Gamepad2 },
  { title: 'Intelligent Systems', icon: Code2 },
];

const LENS_RADIUS = 110;

// Custom hook to scramble text with random characters before settling on the target text
function useTextScramble(targetText, active = true, speed = 35, delay = 0) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!active) return;

    let isCancelled = false;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+~`|}{[]:;?><,./-';
    let frame = 0;
    const duration = 20;
    let timeoutId = null;
    let rAFId = null;

    const run = () => {
      if (isCancelled) return;
      frame++;

      const progress = frame / duration;
      if (progress >= 1) {
        setText(targetText);
        return;
      }

      let result = '';
      for (let i = 0; i < targetText.length; i++) {
        if (targetText[i] === ' ') {
          result += ' ';
          continue;
        }

        const charProgress = i / targetText.length;
        if (progress > charProgress) {
          result += targetText[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setText(result);
      timeoutId = setTimeout(() => {
        rAFId = requestAnimationFrame(run);
      }, 1000 / speed);
    };

    const delayTimeout = setTimeout(() => {
      rAFId = requestAnimationFrame(run);
    }, delay * 1000);

    return () => {
      isCancelled = true;
      clearTimeout(delayTimeout);
      if (timeoutId) clearTimeout(timeoutId);
      if (rAFId) cancelAnimationFrame(rAFId);
    };
  }, [targetText, active, speed, delay]);

  return text;
}

export default function HeroCanvas({ onProgress, onReady, startAnimations }) {
  const containerRef = useRef(null);
  const rimRef = useRef(null);

  // Refs for 3D Parallax scrolling overlays
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const navRef = useRef(null);
  const contactRef = useRef(null);
  const vignetteRef = useRef(null);

  // Optical Glass Magnifying Lens refs (synced with FluidHeroBackground UV space)
  const lensPosRef = useRef({ x: 0, y: 0 });
  const lensUvRef = useRef({ x: 0.5, y: 0.64 });
  const quickXRef = useRef(null);
  const quickYRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const [activeRole, setActiveRole] = useState(0);
  const [hasDiscoveredLens, setHasDiscoveredLens] = useState(false);

  useEffect(() => {
    if (!startAnimations) return;
    const interval = setInterval(() => {
      setActiveRole((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [startAnimations]);

  const scrambledBrandName = useTextScramble('Shaik Hasnain.', startAnimations, 35, 0.5);

  const applyLensPosition = useCallback((x, y) => {
    const container = containerRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        lensUvRef.current.x = x / rect.width;
        lensUvRef.current.y = 1.0 - y / rect.height;
      }
    }
    if (rimRef.current) {
      rimRef.current.style.transform = `translate3d(${x - LENS_RADIUS}px, ${y - LENS_RADIUS}px, 0)`;
    }
  }, []);

  // Initialize Optical Glass Magnifying Lens smooth quickTo tracking
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setInitialFocalCenter = () => {
      if (hasInteractedRef.current) return;
      const rect = container.getBoundingClientRect();
      const initX = rect.width * 0.5;
      const initY = rect.height * 0.36;
      lensPosRef.current.x = initX;
      lensPosRef.current.y = initY;
      applyLensPosition(initX, initY);
    };

    setInitialFocalCenter();

    const duration = prefersReduced ? 0.01 : 0.24;
    quickXRef.current = gsap.quickTo(lensPosRef.current, 'x', {
      duration,
      ease: 'power3.out',
      onUpdate: () => applyLensPosition(lensPosRef.current.x, lensPosRef.current.y),
    });
    quickYRef.current = gsap.quickTo(lensPosRef.current, 'y', {
      duration,
      ease: 'power3.out',
      onUpdate: () => applyLensPosition(lensPosRef.current.x, lensPosRef.current.y),
    });

    window.addEventListener('resize', setInitialFocalCenter);
    return () => {
      window.removeEventListener('resize', setInitialFocalCenter);
    };
  }, [applyLensPosition]);

  const handlePointerMove = useCallback(
    (e) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      hasInteractedRef.current = true;
      setHasDiscoveredLens((prev) => (prev ? prev : true));
      if (quickXRef.current && quickYRef.current) {
        quickXRef.current(x);
        quickYRef.current(y);
      } else {
        applyLensPosition(x, y);
      }
    },
    [applyLensPosition]
  );

  const handlePointerLeave = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    hasInteractedRef.current = false;
    const restX = rect.width * 0.5;
    const restY = rect.height * 0.36;
    if (quickXRef.current && quickYRef.current) {
      quickXRef.current(restX);
      quickYRef.current(restY);
    } else {
      applyLensPosition(restX, restY);
    }
  }, [applyLensPosition]);

  // GSAP ScrollTrigger parallax exit
  useEffect(() => {
    if (!startAnimations) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      if (navRef.current) {
        tl.to(navRef.current, { y: -100, opacity: 0, ease: 'none' }, 0);
      }
      if (contactRef.current) {
        tl.to(contactRef.current, { y: -120, opacity: 0, ease: 'none' }, 0);
      }
      if (titleRef.current) {
        tl.to(titleRef.current, { y: -240, scale: 1.06, opacity: 0.05, ease: 'none' }, 0);
      }
      if (descRef.current) {
        tl.to(descRef.current, { y: 160, opacity: 0, ease: 'none' }, 0);
      }
      if (vignetteRef.current) {
        tl.to(vignetteRef.current, { opacity: 0.3, ease: 'none' }, 0);
      }
    }, containerRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [startAnimations]);

  return (
    <section
      id="hero"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-screen overflow-hidden bg-black"
    >
      {/* Original Fluid Paint-Book WebGL Background (Yellow.jpeg -> Blue.jpeg liquid reveal) + Optical Lens UV Magnification */}
      <div className="absolute inset-0 z-0">
        <FluidHeroBackground
          baseBg={baseBgImg}
          revealBg={revealBgImg}
          lensUvRef={lensUvRef}
          lensRadius={LENS_RADIUS}
          onProgress={onProgress}
          onReady={onReady}
        />
      </div>

      {/* Lighting & Vignette Overlays */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none z-0" />
      <div
        ref={vignetteRef}
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.4) 100%)',
        }}
      />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-0" />

      {/* Optical Glass Magnifying Lens Rim Overlay */}
      <div
        ref={rimRef}
        aria-hidden="true"
        className="absolute top-0 left-0 z-[2] w-[220px] h-[220px] rounded-full pointer-events-none select-none"
        style={{
          transform: `translate3d(calc(50vw - ${LENS_RADIUS}px), calc(36vh - ${LENS_RADIUS}px), 0)`,
          willChange: 'transform',
          border: '1px solid rgba(255, 255, 255, 0.36)',
          background:
            'linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.03) 30%, transparent 60%, rgba(var(--cyan-rgb), 0.08) 100%)',
          boxShadow: `
            -5px -3px 22px -2px rgba(var(--cyan-rgb), 0.42),
            5px 3px 22px -2px rgba(var(--fuchsia-rgb), 0.42),
            inset 1.5px 1.5px 3px rgba(255, 255, 255, 0.48),
            inset -2px -2px 6px rgba(0, 0, 0, 0.4),
            0 14px 36px rgba(0, 0, 0, 0.45)
          `,
        }}
      >
        {/* Chromatic aberration split prism inner hairlines */}
        <div
          className="absolute inset-[1px] rounded-full pointer-events-none mix-blend-screen"
          style={{
            border: '1px solid rgba(var(--cyan-rgb), 0.45)',
            transform: 'translate(-1.2px, -0.8px)',
          }}
        />
        <div
          className="absolute inset-[1px] rounded-full pointer-events-none mix-blend-screen"
          style={{
            border: '1px solid rgba(var(--fuchsia-rgb), 0.45)',
            transform: 'translate(1.2px, 0.8px)',
          }}
        />
        {/* Cardinal optical ticks */}
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-white/40" />
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-white/40" />
        <span className="absolute left-2 top-1/2 -translate-y-1/2 h-[1px] w-2 bg-white/40" />
        <span className="absolute right-2 top-1/2 -translate-y-1/2 h-[1px] w-2 bg-white/40" />
      </div>

      {/* Initial Lens Discovery Micro-Hint (fades out permanently on first pointer move) */}
      {startAnimations && (
        <div
          aria-hidden="true"
          className={`absolute left-1/2 top-[36%] z-[3] pointer-events-none select-none transition-opacity duration-300 ${
            hasDiscoveredLens ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ transform: 'translate(-50%, 126px)' }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 border border-white/15 backdrop-blur-md shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 whitespace-nowrap">
              Move Cursor to Reveal
            </span>
          </div>
        </div>
      )}

      {/* UI Overlay Content */}
      {startAnimations && (
        <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-12 text-white pointer-events-none">
          {/* Top Row: Links and Branding */}
          <div className="flex justify-between items-start w-full">
            <div ref={navRef} className="font-pixel text-xl sm:text-2xl font-bold tracking-wider uppercase">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500">
                {scrambledBrandName || 'Shaik Hasnain.'}
              </span>
            </div>

            {/* Top-Right vertical contact stack */}
            <div
              ref={contactRef}
              className="flex flex-col gap-4 font-satoshi text-sm items-end pointer-events-auto"
            >
              <a
                href="https://linkedin.com/in/shaik-hasnain-55a072396"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-cyan-400 transition-colors duration-300 group"
              >
                <span className="hidden md:inline group-hover:underline">LinkedIn</span>
                <Linkedin size={18} className="text-white group-hover:text-cyan-400 transition-colors" />
              </a>
              <a
                href="mailto:shaikhasnain2007@gmail.com"
                className="flex items-center gap-2 text-white/70 hover:text-fuchsia-400 transition-colors duration-300 group"
              >
                <span className="hidden md:inline group-hover:underline">Email</span>
                <Mail size={18} className="text-white group-hover:text-fuchsia-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Bottom Row: Title and scroll prompt */}
          <div className="flex flex-col md:flex-row justify-between items-end w-full gap-8 md:gap-4 pb-8 md:pb-0">
            {/* Bottom-Left: Title & Dynamic Cycling Role Capsule */}
            <div ref={titleRef} className="w-full md:max-w-xl text-left">
              <div className="flex items-center gap-3 mb-4 pointer-events-auto select-none">
                <div className="relative flex items-center h-10 w-[68px]" style={{ zIndex: 10 }}>
                  {ROLES.map((role, idx) => {
                    const pos = (idx - activeRole + 2 + ROLES.length) % ROLES.length;
                    const IconComp = role.icon;
                    const isActive = idx === activeRole;

                    return (
                      <div
                        key={role.title}
                        className="absolute top-0 w-10 h-10 rounded-full p-[2px] bg-black/85 border border-white/20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_4px_16px_rgba(0,0,0,0.7)] flex items-center justify-center"
                        style={{
                          transform: `translateX(${pos * 18}px)`,
                          zIndex: pos === 2 ? 30 : pos === 1 ? 20 : 10,
                          opacity: pos === 2 ? 1 : pos === 1 ? 0.75 : 0.45,
                        }}
                      >
                        <div
                          className={`w-full h-full rounded-full flex items-center justify-center transition-colors duration-500 ${
                            isActive
                              ? 'bg-gradient-to-tr from-cyan-400/30 to-fuchsia-500/30 text-cyan-300 border border-cyan-400/40 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                              : 'bg-white/5 text-white/40'
                          }`}
                        >
                          <IconComp size={16} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="h-10 px-5 rounded-full bg-black/70 border border-white/20 backdrop-blur-md flex items-center shadow-[0_4px_24px_rgba(0,0,0,0.6)] overflow-hidden relative w-[240px] sm:w-[260px]">
                  <div className="relative w-full h-full flex items-center">
                    {ROLES.map((role, idx) => (
                      <span
                        key={role.title}
                        className={`absolute left-0 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          activeRole === idx
                            ? 'opacity-100 translate-y-0 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500'
                            : 'opacity-0 translate-y-3 pointer-events-none text-white/30'
                        }`}
                      >
                        {role.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <h1 className="font-pixel text-4xl sm:text-6xl md:text-8xl uppercase tracking-tight leading-tight mb-2 select-text cursor-default inline-block">
                <SplitText text="AI/ML" type="chars" stagger={0.03} delay={1.4} /> <br />
                <SplitText
                  text="Engineer"
                  type="chars"
                  stagger={0.03}
                  delay={1.65}
                  className="text-cyan-400"
                />
              </h1>
            </div>

            {/* Bottom-Right: Description and Scroll Prompt */}
            <div
              ref={descRef}
              className="flex flex-col items-start md:items-end text-left md:text-right gap-4 max-w-sm"
            >
              <p className="font-serif italic font-normal text-white/90 text-base md:text-lg leading-relaxed tracking-wide">
                crafting high-performance intelligent interfaces and immersive graphics simulations
                where complex logic meets seamless visual art.
              </p>

              {/* Scroll Indicator */}
              <div className="flex items-center gap-2 text-cyan-400 text-xs tracking-widest uppercase font-bold animate-pulse">
                <span className="md:hidden">Scroll</span>
                <span className="hidden md:inline">Scroll Down</span>
                <div className="p-2 border border-cyan-400/40 rounded-full flex items-center justify-center">
                  <ChevronDown size={14} className="animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
