import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Award, Trophy, BookOpen, Cpu, Sparkles, ShieldCheck, Lock } from 'lucide-react';

const certifications = [
  {
    title: 'Deloitte Cyber Job Simulation',
    issuer: 'Deloitte (Forage)',
    type: 'Simulation',
    icon: ShieldCheck,
    color: 'cyan',
    year: '2026',
    description:
      'Hands-on exposure to practical cybersecurity tasks, threat analysis, and engineering secure software systems.',
  },
  {
    title: 'Mastercard Cybersecurity Simulation',
    issuer: 'Mastercard (Forage)',
    type: 'Simulation',
    icon: Lock,
    color: 'fuchsia',
    year: '2026',
    description:
      'Designed phishing awareness campaigns and analyzed threat simulation metrics for proactive organizational security.',
  },
  {
    title: 'HackSRM Hackathon',
    issuer: 'SRM University AP',
    type: 'Competition',
    icon: Trophy,
    color: 'cyan',
    year: '2026',
    description:
      'Built CampusX AI consensus engine — dynamic multi-LLM aggregation and ranking system.',
  },
  {
    title: 'Hack The Winter – The Second Wave',
    issuer: 'Hackathon Community',
    type: 'Competition',
    icon: Award,
    color: 'fuchsia',
    year: '2025',
    description:
      'Led Team Stark Industries (Angry Bird Edition), architected VOCA with scalable schemas & strict Git PR workflows.',
  },
  {
    title: 'Code to Connect',
    issuer: 'SRM University AP',
    type: 'Competition',
    icon: Sparkles,
    color: 'cyan',
    year: '2026',
    description:
      'Developed SafeEcho mental health support platform with responsive sentiment intelligence.',
  },
  {
    title: 'QC² Quantum Conclave',
    issuer: 'Research & Innovation',
    type: 'Workshop',
    icon: Cpu,
    color: 'fuchsia',
    year: '2026',
    description:
      'Selected participant — quantum gates, superpositions, and molecular computational algorithms.',
  },
  {
    title: 'B.Tech CSE — AI/ML',
    issuer: 'SRM University AP',
    type: 'Degree',
    icon: BookOpen,
    color: 'cyan',
    year: '2025–29',
    featured: true,
    description:
      'Computer Science & Engineering with Artificial Intelligence & Machine Learning specialization — 8.5 CGPA academic standing.',
  },
];

export default function CertificationsSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('.cert-card');
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="relative w-full bg-transparent py-20 px-4 md:px-12 flex flex-col items-center"
    >
      <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-[-10%] -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-500/30 rounded-full blur-[140px] pointer-events-none" />

      {/* Oversized section index */}
      <div className="absolute left-12 top-10 font-syne font-black text-[120px] leading-none text-white/[0.02] select-none pointer-events-none">
        06
      </div>

      <div className="w-full max-w-7xl relative z-10">
        <div className="text-left mb-12">
          <span className="font-mono text-cyan-400 text-xs font-bold tracking-widest uppercase mb-2 inline-flex items-center gap-2">
            // 06. ACHIEVEMENTS <span className="animate-twinkle text-cyan-300">✦</span>
          </span>
          <h2 className="font-pixel text-3xl sm:text-5xl md:text-6xl text-white mt-2 tracking-wide leading-tight">
            Certifications &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-fuchsia-500">
              Awards
            </span>
          </h2>
          <p className="font-serif italic text-base md:text-lg text-white/75 max-w-lg mt-3 leading-relaxed tracking-wide">
            Hackathon victories, academic milestones, and research initiatives that define my
            engineering journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {certifications.map((cert, i) => {
            const IconComp = cert.icon;
            const isCyan = cert.color === 'cyan';

            if (cert.featured) {
              return (
                <div
                  key={i}
                  className="cert-card md:col-span-3 group relative border border-white/[0.09] rounded-3xl bg-[#07070b]/85 backdrop-blur-xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden transition-[border-color,background-color,box-shadow] duration-300 hover:border-cyan-400/40 hover:bg-[#0a0c13]/90"
                >
                  {/* Hover Spotlight & Bottom Ambient Glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(500px circle at 25% 50%, rgba(var(--cyan-rgb), 0.16), transparent 60%), radial-gradient(450px circle at 85% 95%, rgba(var(--fuchsia-rgb), 0.16), transparent 65%)',
                    }}
                  />
                  <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 text-left">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-cyan-400/10 border border-cyan-400/25 text-cyan-400 shadow-[0_0_20px_rgba(var(--cyan-rgb),0.18)]">
                      <IconComp size={22} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                        <span className="text-[9px] font-bold font-syne uppercase tracking-widest px-3 py-1 rounded-full border text-cyan-400 bg-cyan-400/10 border-cyan-400/20">
                          {cert.type}
                        </span>
                        <span className="font-mono text-xs text-white/45">
                          {cert.issuer} • {cert.year}
                        </span>
                      </div>
                      <h3 className="font-syne font-bold text-xl md:text-2xl text-white group-hover:text-cyan-400 transition-colors duration-200">
                        {cert.title}
                      </h3>
                      <p className="font-satoshi text-xs sm:text-sm text-white/65 leading-relaxed mt-1.5 max-w-2xl">
                        {cert.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Academic Standing Badges */}
                  <div className="relative z-10 flex flex-wrap md:flex-col items-start md:items-end gap-2.5 shrink-0">
                    <div className="px-4 py-2 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 flex items-center gap-2">
                      <span className="font-pixel text-xl text-cyan-400">8.5</span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/75">
                        CGPA Standing
                      </span>
                    </div>
                    <span className="text-[10px] font-bold font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 uppercase tracking-wider">
                      ● In Progress • Class of 2029
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={i}
                className="cert-card group relative border border-white/[0.09] rounded-3xl bg-[#07070b]/85 backdrop-blur-xl p-6 flex flex-col justify-between overflow-hidden transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/25 hover:bg-[#0a0c13]/90 text-left"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(300px circle at 50% 30%, ${
                      isCyan ? 'rgba(var(--cyan-rgb),0.26)' : 'rgba(var(--fuchsia-rgb),0.26)'
                    }, transparent 62%)`,
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isCyan
                          ? 'bg-cyan-400/10 border border-cyan-400/20 text-cyan-400'
                          : 'bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400'
                      }`}
                    >
                      <IconComp size={18} />
                    </div>
                    <span
                      className={`text-[9px] font-bold font-syne uppercase tracking-widest px-3 py-1 rounded-full border ${
                        isCyan
                          ? 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20'
                          : 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20'
                      }`}
                    >
                      {cert.type}
                    </span>
                  </div>

                  <h3
                    className={`font-syne font-bold text-lg text-white mb-1 transition-colors duration-200 ${
                      isCyan ? 'group-hover:text-cyan-400' : 'group-hover:text-fuchsia-400'
                    }`}
                  >
                    {cert.title}
                  </h3>
                  <span className="font-satoshi text-xs text-white/40 block mb-3">
                    {cert.issuer} • {cert.year}
                  </span>
                  <p className="font-satoshi text-xs text-white/60 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
