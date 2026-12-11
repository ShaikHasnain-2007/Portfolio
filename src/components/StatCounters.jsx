import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const stats = [
  {
    value: 7,
    suffix: '+',
    label: 'Hackathons & Contests',
    desc: 'Adobe Hackathon, Hack The Winter, HackSRM, My1stHack & QuizOff',
    ringPercent: 86,
    ringTag: '7+',
    accentSide: 'cyan',
  },
  {
    value: 8,
    suffix: '+',
    label: 'Projects Shipped',
    desc: 'AI consensus, FastAPI backends, AEGIS governance & WebXR',
    ringPercent: 92,
    ringTag: '8+',
    accentSide: 'fuchsia',
  },
  {
    value: 8.5,
    suffix: '',
    label: 'Academic Standing (CGPA)',
    desc: 'B.Tech CSE with AI/ML at SRM University AP',
    ringPercent: 85,
    ringTag: '85%',
    isFloat: true,
    accentSide: 'cyan',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Simulations & VR/AR',
    desc: 'Unity 3D FPS, ARC-LABS WebXR, Deloitte & Mastercard Cyber',
    ringPercent: 78,
    ringTag: '5+',
    accentSide: 'fuchsia',
  },
];

function SingleCounter({ stat, shouldAnimate }) {
  const [displayVal, setDisplayVal] = useState(0);
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!shouldAnimate || prefersReduced) return;

    const targetVal = stat.value;
    const isFloat = stat.isFloat;
    const obj = { val: 0 };

    const tween = gsap.to(obj, {
      val: targetVal,
      duration: 1.5,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayVal(isFloat ? parseFloat(obj.val.toFixed(1)) : Math.floor(obj.val));
      },
      onComplete: () => {
        setDisplayVal(targetVal);
      },
    });

    return () => {
      tween.kill();
    };
  }, [shouldAnimate, prefersReduced, stat.value, stat.isFloat]);

  const renderedVal = prefersReduced ? stat.value : displayVal;

  return (
    <span className="font-pixel text-4xl sm:text-5xl text-white tracking-wider">
      {stat.isFloat ? (renderedVal.toFixed ? renderedVal.toFixed(1) : renderedVal) : renderedVal}
    </span>
  );
}

function MetricRing({ percent, tag, idSuffix, shouldAnimate }) {
  const size = 56;
  const strokeWidth = 3.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - percent / 100);
  const gradId = `metric-ring-grad-${idSuffix}`;

  return (
    <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-cyan-hex)" />
            <stop offset="100%" stopColor="var(--color-fuchsia-hex)" />
          </linearGradient>
        </defs>

        {/* Base Hairline Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={strokeWidth}
        />

        {/* Animated Gradient Stroke */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={shouldAnimate ? targetOffset : circumference}
          style={{
            transition: 'stroke-dashoffset 1.35s cubic-bezier(0.23, 1, 0.32, 1)',
            filter: 'drop-shadow(0 0 6px rgba(var(--cyan-rgb), 0.45))',
          }}
        />
      </svg>

      <span className="absolute font-mono text-[10px] font-bold text-white/80 tracking-tighter">
        {tag}
      </span>
    </div>
  );
}

export default function StatCounters() {
  const containerRef = useRef(null);
  const [shouldAnimate, setShouldAnimate] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const checkVisibility = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
        setShouldAnimate(true);
      }
    };

    checkVisibility();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldAnimate(true);
          }
        });
      },
      { threshold: 0.05, rootMargin: '80px' }
    );

    observer.observe(el);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        return;
      }

      const cards = el.querySelectorAll('.stat-bento-card');
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
            onEnter: () => setShouldAnimate(true),
          },
        }
      );
    }, el);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
      checkVisibility();
    }, 150);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-transparent py-14 px-4 md:px-12 flex flex-col items-center"
    >
      {/* Background orb glow */}
      <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-[-10%] -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-500/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, idx) => {
            const isCyan = stat.accentSide === 'cyan';
            return (
              <div
                key={idx}
                className="stat-bento-card group border border-white/[0.08] bg-[#060609]/85 backdrop-blur-xl rounded-3xl p-6 md:p-7 flex flex-col justify-between overflow-hidden relative transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/20 hover:bg-[#0a0c12]/90 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
              >
                {/* Top specular hairline */}
                <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                {/* Soft Ambient Bottom Glow */}
                <div
                  className="absolute inset-x-0 bottom-0 h-28 pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: isCyan
                      ? 'radial-gradient(ellipse 85% 85% at 50% 108%, rgba(var(--cyan-rgb), 0.24), transparent 72%)'
                      : 'radial-gradient(ellipse 85% 85% at 50% 108%, rgba(var(--fuchsia-rgb), 0.24), transparent 72%)',
                  }}
                />
                <div
                  className="absolute bottom-0 inset-x-8 h-[1px] opacity-40 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: isCyan
                      ? 'linear-gradient(to right, transparent, var(--color-cyan-hex), transparent)'
                      : 'linear-gradient(to right, transparent, var(--color-fuchsia-hex), transparent)',
                  }}
                />

                <div className="relative z-10 text-left flex flex-col h-full justify-between">
                  {/* Top Row: Large Counter + Animated Gradient Metric Ring */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline">
                      <SingleCounter stat={stat} shouldAnimate={shouldAnimate} />
                      <span className="font-pixel text-3xl sm:text-4xl text-cyan-400 ml-1">
                        {stat.suffix}
                      </span>
                    </div>

                    <MetricRing
                      percent={stat.ringPercent}
                      tag={stat.ringTag}
                      idSuffix={idx}
                      shouldAnimate={shouldAnimate}
                    />
                  </div>

                  {/* Labels */}
                  <div className="mt-6">
                    <h4 className="font-syne font-bold text-white text-base mb-1.5 tracking-tight group-hover:text-cyan-400 transition-colors duration-200">
                      {stat.label}
                    </h4>
                    <p className="font-satoshi text-xs text-white/55 leading-relaxed">
                      {stat.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
