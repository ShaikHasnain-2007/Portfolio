import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const skillCategories = [
  { id: 'all', name: 'All Skills' },
  { id: 'ai-ml', name: 'AI / Machine Learning' },
  { id: 'game-dev', name: 'Game Development' },
  { id: 'web-dev', name: 'Web Engineering' },
  { id: 'core', name: 'Systems & Languages' },
];

const SKILLS_DATA = [
  // AI / Machine Learning
  {
    name: 'Python',
    category: 'AI / ML',
    type: 'ai-ml',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  },
  {
    name: 'PyTorch',
    category: 'Deep Learning',
    type: 'ai-ml',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg',
  },
  {
    name: 'Hugging Face',
    category: 'Transformers',
    type: 'ai-ml',
    icon: '/huggingface-color.webp',
  },
  {
    name: 'Ollama',
    category: 'Local LLMs',
    type: 'ai-ml',
    icon: '/ollama-icon.webp',
    extraClass: 'invert brightness-[5]',
  },
  {
    name: 'Groq API',
    category: 'LPU Inference',
    type: 'ai-ml',
    icon: '/groq_logo.webp',
  },
  {
    name: 'FastAPI',
    category: 'AI Backend',
    type: 'ai-ml',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
  },
  {
    name: 'LangChain',
    category: 'AI Agents & RAG',
    type: 'ai-ml',
    svgType: 'langchain',
  },

  // Game Development & Spatial Computing
  {
    name: 'Unity Engine',
    category: 'Game Engine',
    type: 'game-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg',
    extraClass: 'invert',
  },
  {
    name: 'C#',
    category: 'Game Logic',
    type: 'game-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
  },
  {
    name: 'AR/VR & WebXR',
    category: 'WebXR / Meta Quest',
    type: 'game-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg',
    extraClass: 'invert',
  },
  {
    name: 'Spatial Computing',
    category: '3D Virtual Spaces',
    type: 'game-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg',
    extraClass: 'invert',
  },
  {
    name: 'Unreal Engine',
    category: '3D Graphics',
    type: 'game-dev',
    icon: '/unrealengine.svg',
    extraClass: 'invert',
  },
  {
    name: '3D Physics',
    category: 'Simulation',
    type: 'game-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg',
    extraClass: 'invert',
  },
  {
    name: 'Three.js',
    category: 'WebGL / 3D',
    type: 'game-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg',
    extraClass: 'invert',
  },

  // Web Engineering
  {
    name: 'React',
    category: 'Frontend',
    type: 'web-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'Next.js',
    category: 'Full Stack',
    type: 'web-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
    extraClass: 'bg-white rounded-full p-0.5',
  },
  {
    name: 'TypeScript',
    category: 'Language',
    type: 'web-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  },
  {
    name: 'Tailwind CSS',
    category: 'Framework',
    type: 'web-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    type: 'web-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Firebase',
    category: 'Cloud / DB',
    type: 'web-dev',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
  },
  {
    name: 'Vite',
    category: 'Build Engine',
    type: 'web-dev',
    icon: '/vite.svg',
  },
  {
    name: 'Framer Motion',
    category: 'Animation',
    type: 'web-dev',
    icon: '/framer_logo_icon_169149.webp',
  },

  // Systems & Languages
  {
    name: 'Cybersecurity',
    category: 'InfoSec & Audit',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/oauth/oauth-original.svg',
  },
  {
    name: 'System Design',
    category: 'Scalable Architecture',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg',
  },
  {
    name: 'C++',
    category: 'Language',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  },
  {
    name: 'Java',
    category: 'OOP Structure',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
  },
  {
    name: 'PostgreSQL',
    category: 'Database',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Docker',
    category: 'DevOps',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
  {
    name: 'Linux',
    category: 'OS / CLI',
    type: 'core',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
  },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');
  const containerRef = useRef(null);
  const gridWrapRef = useRef(null);

  const handleGridMouseMove = (e) => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (isTouch) return;
    const el = gridWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--grid-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--grid-y', `${e.clientY - rect.top}px`);
    el.style.setProperty('--grid-spot', '1');
  };

  const handleGridMouseLeave = () => {
    const el = gridWrapRef.current;
    if (!el) return;
    el.style.setProperty('--grid-spot', '0');
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const el = containerRef.current;
      if (!el) return;

      const header = el.querySelector('.section-header');
      const tabs = el.querySelector('.category-tabs');
      const grid = el.querySelector('.skills-grid');

      if (!header || !tabs || !grid) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          end: 'top 55%',
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(header, { x: -90, opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0);
      tl.fromTo(tabs, { x: 90, opacity: 0 }, { x: 0, opacity: 1, ease: 'power2.out' }, 0.08);
      tl.fromTo(
        grid,
        { y: 60, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0.15
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Recalculate GSAP ScrollTrigger positions when skills filter changes section height
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 50);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [activeTab]);

  const activeSkills =
    activeTab === 'all' ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.type === activeTab);

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative w-full bg-transparent py-20 px-4 md:px-12 flex flex-col items-center"
    >
      <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-fuchsia-500/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-10%] w-[600px] h-[600px] bg-cyan-500/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="absolute right-12 top-10 font-syne font-black text-[120px] leading-none text-white/[0.02] select-none pointer-events-none">
        03
      </div>

      <div className="w-full max-w-7xl relative z-10">
        {/* Header */}
        <div className="section-header text-left mb-12">
          <span className="font-mono text-cyan-400 text-xs font-bold tracking-widest uppercase mb-2 inline-flex items-center gap-2">
            // 03. TECHNICAL ARSENAL <span className="animate-twinkle text-cyan-300">✦</span>
          </span>
          <h2 className="font-pixel text-3xl sm:text-5xl md:text-6xl text-white mt-2 tracking-wide leading-tight">
            Technical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500">
              Arsenal
            </span>
          </h2>
          <p className="font-serif italic text-base md:text-lg text-white/75 max-w-xl mt-3 leading-relaxed tracking-wide">
            Technologies and frameworks I leverage to engineer smart applications and interactive
            graphics simulations.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill Categories"
          className="category-tabs flex flex-wrap gap-2 mb-10 pb-3 border-b border-white/[0.08] text-left"
        >
          {skillCategories.map((cat) => {
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                aria-controls="skills-panel"
                id={`tab-${cat.id}`}
                onClick={() => setActiveTab(cat.id)}
                className={`font-syne text-xs uppercase tracking-widest px-5 py-2.5 rounded-full border transition-[color,background-color,border-color,box-shadow] duration-200 relative cursor-pointer ${
                  isActive
                    ? 'border-cyan-400/50 text-white bg-cyan-500/10 font-bold shadow-[0_0_25px_rgba(var(--cyan-rgb),0.35)]'
                    : 'border-white/[0.08] text-white/45 hover:text-white hover:border-white/25 bg-transparent'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Askane-Inspired Hairline Grid with 4px × 4px Corner Intersection Nodes + Radial Cursor Spotlight */}
        <div
          ref={gridWrapRef}
          onMouseMove={handleGridMouseMove}
          onMouseLeave={handleGridMouseLeave}
          className="skills-grid relative pl-px pt-px"
          style={{
            '--grid-x': '-999px',
            '--grid-y': '-999px',
            '--grid-spot': '0',
          }}
        >
          {/* Lightweight CSS-var radial spotlight illuminating borders & corner dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 mix-blend-screen"
            style={{
              opacity: 'var(--grid-spot)',
              background:
                'radial-gradient(280px circle at var(--grid-x) var(--grid-y), rgba(var(--cyan-rgb), 0.16), rgba(var(--fuchsia-rgb), 0.07) 48%, transparent 74%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 mix-blend-color-dodge"
            style={{
              opacity: 'var(--grid-spot)',
              background:
                'radial-gradient(200px circle at var(--grid-x) var(--grid-y), rgba(var(--cyan-rgb), 0.28), transparent 68%)',
            }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id="skills-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 w-full"
            >
              {activeSkills.map((skill, idx) => (
                <div
                  key={skill.name}
                  className="group relative -ml-px -mt-px h-[126px] sm:h-[134px] p-4 border border-white/[0.08] bg-[#060609]/90 hover:bg-[#0b0d14] hover:border-cyan-400/40 hover:z-20 transition-[background-color,border-color] duration-200 cursor-default flex flex-col items-center justify-center gap-2.5 text-center select-none"
                >
                  {/* 4px × 4px Square Corner Intersection Nodes */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[2.5px] -left-[2.5px] w-1 h-1 bg-[#2a2d38] group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_rgba(var(--cyan-rgb),0.9)] transition-colors duration-200 z-30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[2.5px] -right-[2.5px] w-1 h-1 bg-[#2a2d38] group-hover:bg-cyan-400 group-hover:shadow-[0_0_8px_rgba(var(--cyan-rgb),0.9)] transition-colors duration-200 z-30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[2.5px] -left-[2.5px] w-1 h-1 bg-[#2a2d38] group-hover:bg-fuchsia-400 group-hover:shadow-[0_0_8px_rgba(var(--fuchsia-rgb),0.9)] transition-colors duration-200 z-30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[2.5px] -right-[2.5px] w-1 h-1 bg-[#2a2d38] group-hover:bg-fuchsia-400 group-hover:shadow-[0_0_8px_rgba(var(--fuchsia-rgb),0.9)] transition-colors duration-200 z-30"
                  />

                  {/* Subtle Hover Dither Matrix Highlight */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
                      backgroundSize: '4px 4px',
                      maskImage:
                        'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.85), transparent 80%)',
                      WebkitMaskImage:
                        'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.85), transparent 80%)',
                    }}
                  />

                  {/* Diagonal Hover Shimmer Sweep */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none overflow-hidden"
                    style={{
                      background:
                        'linear-gradient(125deg, transparent 25%, rgba(255,255,255,0.05) 50%, transparent 75%)',
                    }}
                  />

                  {/* Soft Bottom Edge Theme Glow */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        idx % 2 === 0
                          ? 'radial-gradient(ellipse 85% 95% at 50% 105%, rgba(var(--cyan-rgb), 0.28), transparent 72%)'
                          : 'radial-gradient(ellipse 85% 95% at 50% 105%, rgba(var(--fuchsia-rgb), 0.28), transparent 72%)',
                    }}
                  />
                  <div
                    className="absolute bottom-0 inset-x-4 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        idx % 2 === 0
                          ? 'linear-gradient(to right, transparent, var(--color-cyan-hex), transparent)'
                          : 'linear-gradient(to right, transparent, var(--color-fuchsia-hex), transparent)',
                    }}
                  />

                  {/* Skill Logo */}
                  <div className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center relative z-10 transition-transform duration-200 group-hover:scale-110">
                    {skill.svgType === 'langchain' ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-label="LangChain logo"
                        className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-400 drop-shadow-md"
                      >
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                      </svg>
                    ) : (
                      <img
                        src={skill.icon}
                        alt={`${skill.name} logo`}
                        className={`w-7 h-7 sm:w-8 sm:h-8 object-contain drop-shadow-md ${
                          skill.extraClass || ''
                        }`}
                        loading="lazy"
                      />
                    )}
                  </div>

                  {/* Skill Name & Category Sub-label */}
                  <div className="flex flex-col items-center relative z-10">
                    <span className="font-syne font-bold text-xs sm:text-[13px] text-white/90 group-hover:text-white transition-colors duration-200 leading-tight">
                      {skill.name}
                    </span>
                    <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-widest text-white/40 group-hover:text-cyan-300 transition-colors duration-200 mt-1 leading-none">
                      {skill.category}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
