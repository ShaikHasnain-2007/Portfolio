import React, { useEffect, useRef, useState, useCallback, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HeroCanvas from './components/HeroCanvas';
import NetworkPreloader from './components/NetworkPreloader';

import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import AIChatWidget from './components/AIChatWidget';
import MarqueeStrip from './components/MarqueeStrip';

// Resilient lazy loader with auto-retry and cache mismatch recovery
function lazyWithRetry(componentImport) {
  return lazy(() => {
    return new Promise((resolve, reject) => {
      const hasRefreshed = typeof window !== 'undefined' && window.sessionStorage.getItem('chunk_retry_refreshed');

      componentImport()
        .then((module) => {
          if (typeof window !== 'undefined') {
            window.sessionStorage.removeItem('chunk_retry_refreshed');
          }
          resolve(module);
        })
        .catch((error) => {
          // If chunk fails to fetch (e.g. after a new deployment or network glitch)
          if (!hasRefreshed && typeof window !== 'undefined') {
            window.sessionStorage.setItem('chunk_retry_refreshed', 'true');
            window.location.reload();
          } else {
            console.error('Lazy chunk load failed:', error);
            reject(error);
          }
        });
    });
  });
}

const BentoGrid = lazyWithRetry(() => import('./components/BentoGrid'));
const CodeActivitySection = lazyWithRetry(() => import('./components/CodeActivitySection'));
const SkillsSection = lazyWithRetry(() => import('./components/SkillsSection'));
const StatCounters = lazyWithRetry(() => import('./components/StatCounters'));
const ProjectsShowcase = lazyWithRetry(() => import('./components/ProjectsShowcase'));
const InteractiveTimeline = lazyWithRetry(() => import('./components/InteractiveTimeline'));
const CertificationsSection = lazyWithRetry(() => import('./components/CertificationsSection'));
const TestimonialsSection = lazyWithRetry(() => import('./components/TestimonialsSection'));
const ContactSection = lazyWithRetry(() => import('./components/ContactSection'));
const Footer = lazyWithRetry(() => import('./components/Footer'));

class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.warn(`Section Error caught [${this.props.name || 'Component'}]:`, error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full py-12 flex flex-col items-center justify-center text-center px-4">
          <p className="font-satoshi text-xs text-white/40 mb-3">Content temporarily unavailable</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="px-4 py-1.5 rounded-lg bg-white/10 text-white/80 font-syne text-[10px] uppercase font-bold tracking-widest hover:bg-white/20 transition-colors"
          >
            Retry Section
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('Root Error Boundary caught:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full min-h-screen bg-black flex items-center justify-center text-center px-6">
          <div className="max-w-md">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
              !
            </div>
            <h2 className="font-syne text-xl font-bold text-white mb-2">Portfolio Recovery Mode</h2>
            <p className="font-satoshi text-xs text-white/50 mb-6 leading-relaxed">A temporary resource glitch occurred. Click below to refresh your view with the latest version.</p>
            <button
              onClick={() => {
                window.sessionStorage.clear();
                window.location.reload();
              }}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-white font-syne text-xs uppercase font-bold tracking-widest hover:scale-105 transition-transform shadow-lg cursor-pointer"
            >
              Refresh Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function SectionLoader() {
  return (
    <div className="w-full py-20 flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [preloaderFinished, setPreloaderFinished] = useState(false);
  const [isWindowLoaded, setIsWindowLoaded] = useState(() => {
    return typeof document !== 'undefined' ? document.readyState === 'complete' : false;
  });
  const lenisRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'cyberpunk';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.45,
      easing: (t) => 1 - Math.pow(1 - t, 3), // Natural cubic ease-out: responsive start, settles crisply
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      syncTouch: false, // Keep native touch and precision trackpad physics
      wheelMultiplier: 1.0, // 1:1 natural wheel distance
      touchMultiplier: 1.0,
    });
    lenisRef.current = lenis;
    window.lenis = lenis;

    lenis.stop();

    lenis.on('scroll', ScrollTrigger.update);

    const gsapTicker = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(gsapTicker);

    // Keep natural lag smoothing to absorb frame spikes without stuttering
    gsap.ticker.lagSmoothing(500, 33);

    const handleLoad = () => {
      setIsWindowLoaded(true);
    };

    if (document.readyState === 'complete') {
      queueMicrotask(handleLoad);
    } else {
      window.addEventListener('load', handleLoad);
    }

    // Never leave preloader stuck if an external stylesheet/CDN font stalls window.load
    const loadFallbackTimer = setTimeout(handleLoad, 3200);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(gsapTicker);
      window.removeEventListener('load', handleLoad);
      clearTimeout(loadFallbackTimer);
    };
  }, []);

  useEffect(() => {
    if (preloaderFinished && lenisRef.current) {
      lenisRef.current.start();
      // Staged refreshes to account for lazy-loaded sections expanding the DOM
      const t1 = setTimeout(() => ScrollTrigger.refresh(), 100);
      const t2 = setTimeout(() => ScrollTrigger.refresh(), 500);
      const t3 = setTimeout(() => ScrollTrigger.refresh(), 1200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }
  }, [preloaderFinished]);

  const handlePreloaderDismissed = useCallback(() => {
    setPreloaderFinished(true);
  }, []);

  const handleHeroReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const isPreloaderReady = isReady && isWindowLoaded;

  return (
    <RootErrorBoundary>
      <div className="w-full bg-black text-white relative min-h-screen">
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
          <div className="absolute inset-0 bg-cyber-dots opacity-80" />
          
          <div className="absolute top-[15%] left-[-15%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(var(--cyan-rgb),0.48)_0%,transparent_75%)] blur-[120px] animate-orb-float-1" />
          <div className="absolute bottom-[10%] right-[-15%] w-[55vw] h-[55vw] rounded-full bg-[radial-gradient(circle,rgba(var(--fuchsia-rgb),0.48)_0%,transparent_75%)] blur-[130px] animate-orb-float-2" />
        </div>

        {!preloaderFinished && (
          <NetworkPreloader
            progress={loadingProgress}
            isReady={isPreloaderReady}
            onDismissed={handlePreloaderDismissed}
          />
        )}

        {preloaderFinished && (
          <>
            <Navbar />
            <CustomCursor />
          </>
        )}
        
        <ScrollProgress />
        <AIChatWidget />

        <main id="main-content" className="w-full">
          <HeroCanvas
            onProgress={setLoadingProgress}
            onReady={handleHeroReady}
            startAnimations={preloaderFinished}
          />
          
          <MarqueeStrip 
            texts={[
              'AI/ML ENGINEER', 
              'GAME DEVELOPER', 
              'SRM UNIVERSITY AP', 
              'HACKATHON WINNER', 
              'CREATIVE CODER', 
              'IMMERSIVE DESIGNS'
            ]}
            speed="medium"
            color="cyan"
          />
          
          <SectionErrorBoundary name="BentoGrid">
            <Suspense fallback={<SectionLoader />}>
              <BentoGrid />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="CodeActivitySection">
            <Suspense fallback={<SectionLoader />}>
              <CodeActivitySection />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="SkillsSection">
            <Suspense fallback={<SectionLoader />}>
              <SkillsSection />
            </Suspense>
          </SectionErrorBoundary>
          
          <SectionErrorBoundary name="StatCounters">
            <Suspense fallback={<SectionLoader />}>
              <StatCounters />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="ProjectsShowcase">
            <Suspense fallback={<SectionLoader />}>
              <ProjectsShowcase />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="InteractiveTimeline">
            <Suspense fallback={<SectionLoader />}>
              <InteractiveTimeline />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="CertificationsSection">
            <Suspense fallback={<SectionLoader />}>
              <CertificationsSection />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="TestimonialsSection">
            <Suspense fallback={<SectionLoader />}>
              <TestimonialsSection />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="ContactSection">
            <Suspense fallback={<SectionLoader />}>
              <ContactSection />
            </Suspense>
          </SectionErrorBoundary>

          <SectionErrorBoundary name="Footer">
            <Suspense fallback={<SectionLoader />}>
              <Footer />
            </Suspense>
          </SectionErrorBoundary>
        </main>
      </div>
    </RootErrorBoundary>
  );
}
