import { useRef, useEffect, useState } from 'react';
import {
  Github,
  Cpu,
  Gamepad2,
  HeartHandshake,
  Server,
  ShieldCheck,
  Glasses,
  ArrowUpRight,
} from 'lucide-react';
import { gsap } from 'gsap';
import MagneticElement from './MagneticElement';

const projects = [
  {
    title: 'CampusX',
    description:
      'An advanced AI consensus engine engineered to evaluate, aggregate, and rank multiple LLM outputs dynamically. Built during the HackSRM hackathon.',
    tech: ['AI/ML', 'Python', 'LLM Consensus', 'React', 'Next.js'],
    github: 'https://github.com/ShaikHasnain-2007/CampusX',
    icon: Cpu,
    gradient: 'from-cyan-500/20 to-blue-500/20',
    accentSide: 'cyan',
    bannerText: 'AI Consensus Engine',
  },
  {
    title: 'ipl-ai-backend',
    description:
      'High-performance AI inference backend engineered with FastAPI, featuring predictive match simulation algorithms, real-time ball-by-ball telemetry, and automated statistical endpoints.',
    tech: ['FastAPI', 'Python', 'AI/ML Inference', 'Predictive Analytics', 'REST API'],
    github: 'https://github.com/ShaikHasnain-2007/ipl-ai-backend',
    icon: Server,
    gradient: 'from-blue-500/20 to-indigo-500/20',
    accentSide: 'cyan',
    bannerText: 'FastAPI AI Predictive Engine',
  },
  {
    title: 'AEGIS Governance System',
    description:
      'A scalable enterprise governance and compliance architecture engineered with multi-tenant database management, automated audit trails, and strict role-based access security.',
    tech: ['Full-Stack', 'System Design', 'Database Mgmt', 'Scalable Architecture', 'Security'],
    github: 'https://github.com/ShaikHasnain-2007/AEGIS-Governance-System',
    icon: ShieldCheck,
    gradient: 'from-fuchsia-500/20 to-purple-500/20',
    accentSide: 'fuchsia',
    bannerText: 'Scalable System Architecture',
  },
  {
    title: 'ARC-LABS / Spatial WebXR',
    description:
      'Immersive spatial computing environment and WebXR virtual laboratory featuring interactive 3D scene graphs, spatial audio, and live testing on Meta Quest hardware.',
    tech: ['AR/VR', 'WebXR', 'Spatial Computing', 'Three.js', 'Meta Quest'],
    github: 'https://github.com/ShaikHasnain-2007/ARC-LABS',
    icon: Glasses,
    gradient: 'from-emerald-500/20 to-teal-500/20',
    accentSide: 'cyan',
    bannerText: 'Spatial Computing & WebXR',
  },
  {
    title: 'Unity Zombie Apocalypse FPS',
    description:
      'A high-octane 3D first-person shooter game featuring intelligent zombie AI behavior states, pathfinding systems, and physics-based player movement dynamics.',
    tech: ['Unity Engine', 'C#', 'AI Pathfinding', '3D Graphics', 'Game Physics'],
    github: 'https://github.com/ShaikHasnain-2007/Zombie-FPS-Unity',
    icon: Gamepad2,
    gradient: 'from-amber-500/20 to-orange-500/20',
    accentSide: 'fuchsia',
    bannerText: '3D Physics FPS Game',
  },
  {
    title: 'SafeEcho',
    description:
      'A specialized mental health web application engineered for the Code to Connect hackathon. Tailored around emotional intelligence, sentiment analysis, and responsive support.',
    tech: ['React.js', 'Tailwind CSS', 'Sentiment Logic', 'Framer Motion'],
    github: 'https://github.com/ShaikHasnain-2007/SafeEcho',
    icon: HeartHandshake,
    gradient: 'from-teal-500/20 to-cyan-500/20',
    accentSide: 'cyan',
    bannerText: 'Sentiment AI Platform',
  },
];

function ProjectCard({ project, index, isActive, onHoverStart, onHoverEnd }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouch) return;

    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5.5;
    const rotateY = ((x - centerX) / centerX) * 5.5;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
    if (onHoverEnd) onHoverEnd();
  };

  const IconComp = project.icon;
  const isCyan = project.accentSide === 'cyan';

  return (
    <div
      ref={cardRef}
      onMouseEnter={onHoverStart}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative border rounded-3xl bg-[#07070b]/85 backdrop-blur-xl p-5 md:p-7 flex flex-col justify-between overflow-hidden spotlight-card h-full transition-[opacity,border-color,box-shadow] duration-300 ${
        isActive
          ? 'opacity-100 border-white/20 shadow-[0_18px_45px_rgba(0,0,0,0.6)]'
          : 'opacity-65 border-white/[0.08] hover:opacity-100 hover:border-white/20'
      }`}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Interactive Cursor Spotlight */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: isCyan
            ? 'radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--cyan-rgb), 0.25), transparent 55%)'
            : 'radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(var(--fuchsia-rgb), 0.25), transparent 55%)',
        }}
      />

      {/* Ambient Bottom-Edge Theme Glow (bleeding up on active / hovered card) */}
      <div
        className={`absolute inset-x-0 bottom-0 h-32 pointer-events-none transition-opacity duration-500 ${
          isActive ? 'opacity-80 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-90'
        }`}
        style={{
          background: isCyan
            ? 'radial-gradient(ellipse 85% 95% at 50% 108%, rgba(var(--cyan-rgb), 0.28), transparent 72%)'
            : 'radial-gradient(ellipse 85% 95% at 50% 108%, rgba(var(--fuchsia-rgb), 0.28), transparent 72%)',
        }}
      />
      <div
        className={`absolute bottom-0 inset-x-8 h-[1px] pointer-events-none transition-opacity duration-300 ${
          isActive ? 'opacity-70 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-90'
        }`}
        style={{
          background: isCyan
            ? 'linear-gradient(to right, transparent, var(--color-cyan-hex), transparent)'
            : 'linear-gradient(to right, transparent, var(--color-fuchsia-hex), transparent)',
        }}
      />

      <div className="flex flex-col flex-grow relative z-10" style={{ transformStyle: 'preserve-3d' }}>
        {/* Dynamic Abstract Tech Banner */}
        <div
          className={`relative w-full h-24 md:h-32 rounded-2xl bg-gradient-to-br ${project.gradient} border border-white/[0.08] overflow-hidden flex items-center justify-center mb-4 shrink-0 transition-transform duration-300`}
          style={{ transform: 'translateZ(10px)' }}
        >
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <IconComp className="w-12 h-12 md:w-16 md:h-16 text-white/85 group-hover:scale-110 transition-transform duration-300 relative z-10" />
          <span className="absolute bottom-2.5 left-3 text-[9px] font-bold tracking-widest uppercase text-white/70 font-mono">
            {project.bannerText}
          </span>
          <span className="absolute top-2.5 right-3 font-mono text-[10px] font-bold text-white/40">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Project Meta */}
        <span
          className="text-cyan-400 text-[10px] font-bold tracking-widest uppercase font-mono"
          style={{ transform: 'translateZ(12px)' }}
        >
          PROJECT // {String(index + 1).padStart(2, '0')}
        </span>
        <h3
          className="font-syne font-bold text-xl md:text-2xl text-white mt-0.5 mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-fuchsia-500 transition-colors duration-300"
          style={{ transform: 'translateZ(18px)' }}
        >
          {project.title}
        </h3>
        <p
          className="font-satoshi text-xs md:text-sm text-white/65 leading-relaxed mb-4 line-clamp-3 md:line-clamp-4"
          style={{ transform: 'translateZ(8px)' }}
        >
          {project.description}
        </p>
      </div>

      <div className="shrink-0 relative z-10" style={{ transformStyle: 'preserve-3d' }}>
        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-4" style={{ transform: 'translateZ(14px)' }}>
          {project.tech.map((t, i) => (
            <span
              key={i}
              className="text-[9px] font-bold font-syne text-white/80 bg-white/[0.04] border border-white/10 rounded-full px-2.5 py-0.5 uppercase tracking-wider"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Footer Actions with ↗ to → rotation */}
        <div
          className="flex items-center justify-between gap-4 pt-3 border-t border-white/[0.08]"
          style={{ transform: 'translateZ(16px)' }}
        >
          <MagneticElement>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex items-center gap-2 text-white/75 hover:text-cyan-400 font-bold font-syne text-[10px] uppercase tracking-widest transition-colors duration-200 cursor-pointer"
            >
              <Github size={13} />
              <span>View Repository</span>
              <ArrowUpRight
                size={13}
                className="text-cyan-400 transition-transform duration-200 group-hover:rotate-45 group-hover/link:translate-x-0.5"
              />
            </a>
          </MagneticElement>

          {project.liveUrl && (
            <MagneticElement>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/demo inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/15 hover:border-cyan-400/50 hover:bg-cyan-400/10 text-white/85 hover:text-cyan-300 font-bold font-syne text-[10px] uppercase tracking-widest transition-[border-color,background-color,color] duration-200 cursor-pointer"
              >
                <span>Live Demo</span>
                <ArrowUpRight
                  size={12}
                  className="text-cyan-400 transition-transform duration-200 group-hover/demo:rotate-45"
                />
              </a>
            </MagneticElement>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsShowcase() {
  const containerRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isNearEnd, setIsNearEnd] = useState(false);
  const [isReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const container = containerRef.current;
    const pinEl = pinRef.current;
    const track = trackRef.current;
    if (!container || !pinEl || !track || isReducedMotion) return;

    const getTranslateX = () => {
      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      return Math.min(0, -(trackWidth - viewportWidth));
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => '+=' + Math.max(0, track.scrollWidth - window.innerWidth),
          pin: true,
          scrub: 0.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              projects.length - 1,
              Math.max(0, Math.round(self.progress * (projects.length - 1)))
            );
            setActiveIndex(idx);
            setIsNearEnd(self.progress > 0.94);
          },
        },
      });

      tl.to(track, {
        x: getTranslateX,
        ease: 'none',
      });
    }, containerRef);

    const refreshTimer = setTimeout(() => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    }, 200);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [isReducedMotion]);

  const displayedActive = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const progressPercent = ((displayedActive + 1) / projects.length) * 100;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full bg-transparent"
    >
      <div ref={pinRef} className="h-screen w-full flex flex-col justify-center bg-transparent relative">
        {/* Background neon orb glows */}
        <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/30 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 right-[-10%] -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-500/30 rounded-full blur-[140px] pointer-events-none" />

        {/* Oversized section index */}
        <div className="absolute left-12 top-6 font-syne font-black text-[120px] leading-none text-white/[0.02] select-none pointer-events-none">
          04
        </div>

        {/* Outer content container flow (buffered top/bottom padding prevents unpin heading clip) */}
        <div className="w-full flex flex-col justify-between h-full pt-16 pb-12 md:pt-20 md:pb-16 relative z-10">
          {/* Header block */}
          <div className="w-full px-6 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="text-left">
              <span className="font-mono text-fuchsia-400 text-xs font-bold tracking-widest uppercase mb-1 inline-flex items-center gap-2">
                // 04. SELECTED CREATIONS{' '}
                <span className="animate-twinkle-delay-1 text-fuchsia-300">✦</span>
              </span>
              <h2 className="font-pixel text-3xl sm:text-5xl md:text-6xl text-white mt-1 tracking-wide leading-tight">
                Selected{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500">
                  Creations
                </span>
              </h2>
            </div>

            <div className="flex flex-col md:items-end gap-2 text-left md:text-right max-w-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-[11px] font-mono tracking-wider w-fit">
                <span className="animate-pulse">●</span>
                <span>HORIZONTAL SCROLL AREA ➔</span>
              </div>
              <p className="font-serif italic text-sm md:text-base text-white/75 leading-relaxed tracking-wide">
                A selective snapshot of products built during hackathons, academic research, and
                smart interface experiments.
              </p>
            </div>
          </div>

          {/* Horizontal Track Area */}
          <div
            className={`relative w-full flex-grow flex items-center my-3 ${
              isReducedMotion ? 'overflow-x-auto no-scrollbar' : 'overflow-hidden'
            }`}
          >
            <div
              ref={trackRef}
              className="flex gap-6 md:gap-10 px-6 md:px-16 items-stretch"
              style={{ width: 'max-content' }}
            >
              {projects.map((proj, idx) => (
                <div
                  key={proj.title}
                  className="project-card-wrapper w-[85vw] sm:w-[420px] md:w-[480px] flex-shrink-0 h-[48vh] min-h-[370px] max-h-[460px]"
                >
                  <ProjectCard
                    project={proj}
                    index={idx}
                    isActive={displayedActive === idx}
                    onHoverStart={() => setHoveredIndex(idx)}
                    onHoverEnd={() => setHoveredIndex(null)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom-Left Counter & Progress Bar (fades out cleanly before unpinning) */}
          <div
            className={`w-full px-6 md:px-16 flex items-center justify-start gap-6 text-[11px] font-mono font-bold tracking-widest uppercase transition-opacity duration-200 ${
              isNearEnd ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-cyan-400">
                {String(displayedActive + 1).padStart(2, '0')}
              </span>
              <span className="text-white/25">/</span>
              <span className="text-white/50">{String(projects.length).padStart(2, '0')}</span>
            </div>

            <div className="w-28 sm:w-40 h-[2px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-[width] duration-300 ease-out"
                style={{
                  width: `${progressPercent}%`,
                  background:
                    'linear-gradient(to right, var(--color-cyan-hex), var(--color-fuchsia-hex))',
                }}
              />
            </div>

            <span className="text-white/35 hidden sm:inline">
              {projects[displayedActive]?.title}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
