import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, GraduationCap, ArrowDownRight } from 'lucide-react';
import BentoCard from './BentoCard';
import CyberMiniGame from './CyberMiniGame';

const BIO_SEGMENTS = [
  { text: 'I am an AI/ML developer & CS scholar at SRM University AP. Passionate about building high-performance intelligence consensus engines like', highlight: false },
  { text: 'CampusX', highlight: true },
  { text: ', scalable', highlight: false, noLeadingSpace: true },
  { text: 'FastAPI backends', highlight: true },
  { text: ', and immersive spatial WebXR simulations in', highlight: false, noLeadingSpace: true },
  { text: 'Unity & Meta Quest', highlight: true },
  { text: '.', highlight: false, noLeadingSpace: true },
];

export default function BentoGrid() {
  const gridRef = useRef(null);
  const bioContainerRef = useRef(null);

  // GSAP scroll trigger edge-assembly scroll-scrub animations for bento wrappers
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!gridRef.current) return;
      const wrappers = gridRef.current.querySelectorAll('.bento-wrapper');
      if (!wrappers || wrappers.length < 5) return;

      const isMobile = window.innerWidth < 768;
      const shiftX = isMobile ? window.innerWidth : 800;
      const shiftY = isMobile ? window.innerHeight : 500;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 96%',
          end: 'top 60%',
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      });

      // Card 1 (Gallery) -> Left Edge
      tl.fromTo(
        wrappers[0],
        { x: -shiftX, opacity: 0, scale: 0.85, rotate: isMobile ? 0 : -6 },
        { x: 0, opacity: 1, scale: 1, rotate: 0, ease: 'power2.out' },
        0
      );

      // Card 2 (Intro & Bio) -> Right Edge
      tl.fromTo(
        wrappers[1],
        { x: shiftX, opacity: 0, scale: 0.85, rotate: isMobile ? 0 : 6 },
        { x: 0, opacity: 1, scale: 1, rotate: 0, ease: 'power2.out' },
        0
      );

      // Card 3 (Tools) -> Left Edge
      tl.fromTo(
        wrappers[2],
        { x: -shiftX, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0.12
      );

      // Card 4 (Neon Defender) -> Bottom Edge
      tl.fromTo(
        wrappers[3],
        { y: shiftY, opacity: 0, scale: 0.88 },
        { y: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0.12
      );

      // Card 5 (Location & Education) -> Right Edge
      tl.fromTo(
        wrappers[4],
        { x: shiftX, opacity: 0, scale: 0.88 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0.16
      );
    }, gridRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  // Scroll-Triggered Blur-to-Sharp Bio Reveal (scrub: true)
  useEffect(() => {
    const bioEl = bioContainerRef.current;
    if (!bioEl) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const words = bioEl.querySelectorAll('.bio-word');
    if (!words.length) return;

    if (prefersReduced) {
      gsap.set(words, { opacity: 1, filter: 'blur(0px)' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.25, filter: 'blur(4px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: bioEl,
            start: 'top 84%',
            end: 'top 36%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, bioEl);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const target = document.getElementById('projects');
    if (!target) return;
    if (window.lenis) {
      window.lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Wallpaper list
  const wallpapers = [
    '/wall1.webp',
    '/wall2.webp',
    '/wall3.webp',
    '/wall4.webp',
    '/wall5.webp',
    '/wall6.webp',
    '/wall7.webp',
  ];

  const duplicatedWallpapers = [...wallpapers, ...wallpapers];

  // Tools logos list
  const tools = [
    { name: 'React', src: '/react.svg', isInverted: false },
    { name: 'Vite', src: '/vite.svg', isInverted: false },
    { name: 'Groq', src: '/groq_logo.webp', isInverted: false },
    { name: 'Hugging Face', src: '/huggingface-color.webp', isInverted: false },
    { name: 'Ollama', src: '/ollama-icon.webp', isInverted: true },
    { name: 'GitHub', src: '/github.svg', isInverted: true },
    { name: 'Unreal Engine', src: '/unrealengine.svg', isInverted: true },
    { name: 'Framer', src: '/framer_logo_icon_169149.webp', isInverted: false },
    { name: 'Spline', src: '/spline_logo.webp', isInverted: false },
  ];

  const duplicatedTools = [...tools, ...tools, ...tools, ...tools];

  return (
    <section
      id="about"
      className="relative w-full bg-transparent pt-20 pb-8 px-4 md:px-12 flex justify-center"
    >
      {/* Background Accent Lights */}
      <div className="absolute top-1/4 left-[-10%] w-[600px] h-[600px] bg-cyan-500/35 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[600px] h-[600px] bg-fuchsia-500/35 rounded-full blur-[130px] pointer-events-none" />

      {/* Decorative oversized section index */}
      <div className="absolute left-12 top-10 font-syne font-black text-[120px] leading-none text-white/[0.02] select-none pointer-events-none">
        01
      </div>

      {/* Grid Container */}
      <div
        ref={gridRef}
        className="grid grid-cols-12 gap-5 w-full max-w-7xl auto-rows-[180px] md:auto-rows-[160px]"
      >
        {/* CARD 1: Wallpaper Gallery (5 cols, 2 rows) */}
        <div className="bento-wrapper col-span-12 md:col-span-5 row-span-2">
          <BentoCard className="w-full h-full flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none" />

            <div className="relative w-full flex items-center overflow-hidden h-full z-0">
              <div className="flex gap-4 p-4 animate-slide-horizontal w-max">
                {duplicatedWallpapers.map((src, index) => (
                  <div
                    key={index}
                    className="w-48 h-56 md:h-64 rounded-2xl overflow-hidden shrink-0 border border-white/10 shadow-lg relative group/item"
                  >
                    <img
                      src={src}
                      alt={`Wallpaper ${(index % wallpapers.length) + 1}`}
                      className="w-full h-full object-cover zoom-image"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>

        {/* CARD 2: Intro & Scroll-Scrubbed Blur-to-Sharp Bio Reveal (7 cols, 2 rows) */}
        <div className="bento-wrapper col-span-12 md:col-span-7 row-span-2">
          <BentoCard className="w-full h-full p-5 sm:p-7 md:p-8 flex flex-col justify-between bg-[#060609]/80 border-white/[0.08]">
            {/* Ambient subtle corner glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-65"
              style={{
                background:
                  'radial-gradient(360px circle at 92% 95%, rgba(var(--cyan-rgb), 0.14), transparent 70%)',
              }}
            />

            <div className="text-left relative z-10 flex-1 flex flex-col justify-center">
              <span className="font-mono text-cyan-400 text-xs font-bold tracking-widest uppercase mb-1.5 inline-flex items-center gap-2">
                // 01. WHO I AM <span className="animate-twinkle text-cyan-300">✦</span>
              </span>
              <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-white mt-1 mb-3.5 tracking-wide leading-tight">
                Hi, I&apos;m Shaik Hasnain
              </h2>

              {/* Scroll-Triggered Blur-to-Sharp Bio Reveal */}
              <p
                ref={bioContainerRef}
                className="font-satoshi text-sm sm:text-base md:text-[18px] text-white/90 leading-[1.65] max-w-2xl font-normal tracking-wide"
              >
                {BIO_SEGMENTS.map((seg, sIdx) => {
                  const words = seg.text.split(' ');
                  return (
                    <span key={sIdx}>
                      {!seg.noLeadingSpace && sIdx > 0 ? ' ' : ''}
                      {words.map((word, wIdx) => (
                        <span key={`${sIdx}-${wIdx}`}>
                          {wIdx > 0 ? ' ' : ''}
                          <span
                            className={`bio-word inline-block will-change-[opacity,filter] ${
                              seg.highlight
                                ? 'font-serif italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500 px-[1px]'
                                : 'text-white/95'
                            }`}
                          >
                            {word}
                          </span>
                        </span>
                      ))}
                    </span>
                  );
                })}
              </p>
            </div>

            {/* Clean Architectural Footer Bar (replaces inline form) */}
            <div className="relative z-10 pt-3.5 mt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/45">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>SRM University AP • AI/ML &amp; Spatial Systems</span>
              </div>

              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-1.5 font-syne text-[10px] font-bold uppercase tracking-widest text-white/80 hover:text-cyan-400 transition-colors cursor-pointer"
              >
                <span>Explore Creations</span>
                <ArrowDownRight
                  size={13}
                  className="text-cyan-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
            </div>
          </BentoCard>
        </div>

        {/* CARD 3: Tools Marquee (12 cols, 1 row) */}
        <div className="bento-wrapper col-span-12 row-span-1">
          <BentoCard className="w-full h-full flex flex-col justify-center py-2">
            <div
              className="flex items-center w-full h-full overflow-hidden z-0"
              style={{
                maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
              }}
            >
              <div className="flex gap-8 items-center px-4 animate-marquee">
                {duplicatedTools.map((tool, index) => (
                  <div key={index} className="flex items-center gap-3 shrink-0 group/tool">
                    <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 p-2 flex items-center justify-center relative overflow-hidden transition-colors group-hover/tool:border-cyan-400">
                      <img
                        src={tool.src}
                        alt={tool.name}
                        className={`w-full h-full object-contain transition-transform duration-300 group-hover/tool:scale-110 ${
                          tool.isInverted ? 'invert brightness-[5]' : ''
                        }`}
                        loading="lazy"
                      />
                    </div>
                    <span className="font-syne text-sm font-semibold tracking-tight text-white/60 group-hover/tool:text-white transition-colors duration-300">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>

        {/* CARD 4: Playable Micro-Game: Neon Defender (6 cols, 2 rows) */}
        <div className="bento-wrapper col-span-12 md:col-span-6 row-span-2">
          <BentoCard className="w-full h-full p-0 overflow-hidden">
            <CyberMiniGame />
          </BentoCard>
        </div>

        {/* CARD 5: Location & Education Card (6 cols, 2 rows) */}
        <div className="bento-wrapper col-span-12 md:col-span-6 row-span-2">
          <BentoCard className="w-full h-full p-5 sm:p-6 md:p-7 flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-fuchsia-500/5 pointer-events-none" />
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

            <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-cyan-400/10 blur-xl pointer-events-none animate-pulse" />
            <div className="absolute bottom-12 left-8 w-16 h-16 rounded-full bg-fuchsia-500/10 blur-xl pointer-events-none animate-pulse [animation-delay:1s]" />

            {/* Top row: Location & Status */}
            <div className="relative z-10 text-left">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                    <MapPin size={13} className="text-cyan-400" />
                  </div>
                  <span className="font-mono text-cyan-400 text-xs font-bold tracking-widest uppercase">
                    LOCATION
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                    Available for Projects
                  </span>
                </div>
              </div>

              <h3 className="font-pixel text-xl sm:text-2xl text-white mt-1 mb-0.5 tracking-wide">
                Andhra Pradesh
              </h3>
              <p className="font-satoshi text-xs text-white/50">India 🇮🇳</p>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent relative z-10 my-2" />

            {/* Middle: Currently Exploring */}
            <div className="relative z-10 text-left">
              <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono font-bold block mb-1.5">
                // CURRENTLY EXPLORING
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Consensus LLMs', 'Unity State Machines', 'WebGL Shaders', 'Quantum Logic'].map(
                  (topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-satoshi text-white/80 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors cursor-default"
                    >
                      {topic}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent relative z-10 my-2" />

            {/* Bottom: Education */}
            <div className="relative z-10 text-left">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                    <GraduationCap size={13} className="text-fuchsia-400" />
                  </div>
                  <span className="font-mono text-fuchsia-400 text-xs font-bold tracking-widest uppercase">
                    EDUCATION
                  </span>
                </div>
                <span className="text-[9px] font-bold font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2 py-0.5 uppercase tracking-wider">
                  ● In Progress
                </span>
              </div>
              <h3 className="font-pixel text-base sm:text-lg text-white mb-0.5 tracking-wide">
                SRM University AP
              </h3>
              <p className="font-satoshi text-[11px] sm:text-xs text-white/50 leading-relaxed mb-2">
                B.Tech CSE — AI &amp; Machine Learning Specialization
              </p>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold font-mono text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-2.5 py-0.5 uppercase tracking-wider">
                  8.5 CGPA
                </span>
                <span className="text-[9px] font-bold font-mono text-white/50 bg-white/5 border border-white/10 rounded-full px-2.5 py-0.5 uppercase tracking-wider">
                  2025 — 2029
                </span>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
