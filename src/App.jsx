import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import CircuitBackground from './components/CircuitBackground';
import Navbar from './components/Navbar';
import TerminalPreloader from './components/TerminalPreloader';
import IntroSequence from './components/IntroSequence';
import Hero from './components/Hero';
import TelemetryMarquee from './components/TelemetryMarquee';

const BelowFoldSections = lazy(() => import('./components/BelowFoldSections'));

const SectionFallback = () => <div className="min-h-[400px] w-full" aria-hidden="true" />;

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
  ScrollTrigger.clearScrollMemory('manual');
}

const readInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark';
  try {
    return localStorage.getItem('rm-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

function App() {
  const lenisRef = useRef(null);
  const navWrapRef = useRef(null);
  const [bootPhase, setBootPhase] = useState('loading'); // 'loading' -> 'flicker' -> 'ready'
  const [theme, setTheme] = useState(readInitialTheme);
  const bootPhaseRef = useRef('loading');
  const modalOpenRef = useRef(false);

  // Sync theme attribute/class on <html> and persist choice
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#05060A' : '#F8FAFC');
    }
    try {
      localStorage.setItem('rm-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Force scroll strictly to 0 on every refresh so mobile browsers never restore mid-intro opacity
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarseTouch =
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    window.scrollTo(0, 0);

    if (reducedMotion || isCoarseTouch) {
      document.body.style.overflow = reducedMotion ? '' : 'hidden';
      const refreshAll = () => ScrollTrigger.refresh();
      const refreshId = setTimeout(refreshAll, 250);
      document.fonts?.ready?.then(refreshAll);
      window.addEventListener('load', refreshAll);
      return () => {
        clearTimeout(refreshId);
        window.removeEventListener('load', refreshAll);
        document.body.style.overflow = '';
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    lenis.stop();
    document.body.style.overflow = 'hidden';

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshAll = () => ScrollTrigger.refresh();
    const refreshId = setTimeout(refreshAll, 300);
    document.fonts?.ready?.then(refreshAll);
    window.addEventListener('load', refreshAll);

    return () => {
      clearTimeout(refreshId);
      window.removeEventListener('load', refreshAll);
      document.body.style.overflow = '';
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Debounced ScrollTrigger.refresh() on viewport resize / phone rotation
  useEffect(() => {
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    let timer = null;

    const isMobileViewport = () =>
      window.innerWidth < 768 ||
      (window.matchMedia('(pointer: coarse)').matches &&
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches);

    const scheduleRefresh = (force = false) => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore mobile vertical-only resizes (collapsing top URL bar + bottom toolbar can exceed 120px)
      if (!force && nextW === lastW && (isMobileViewport() || Math.abs(nextH - lastH) < 120)) return;
      lastW = nextW;
      lastH = nextH;
      clearTimeout(timer);
      timer = setTimeout(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      }, 180);
    };

    const onResize = () => scheduleRefresh(false);
    const onOrient = () => scheduleRefresh(true);

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrient, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrient);
    };
  }, []);

  const handleBootRevealStart = useCallback(() => {
    bootPhaseRef.current = 'flicker';
    setBootPhase('flicker');
  }, []);

  const handleBootComplete = useCallback(() => {
    bootPhaseRef.current = 'ready';
    setBootPhase('ready');
    if (!modalOpenRef.current) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
      lenisRef.current?.scrollTo(0, { immediate: true });
      lenisRef.current?.resize();
      lenisRef.current?.start();
    }
    requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh(true);
    });
    setTimeout(() => ScrollTrigger.refresh(true), 120);
  }, []);

  const handleSkipToMain = useCallback((scrollPos) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(scrollPos, { duration: 1.35 });
    } else {
      window.scrollTo({ top: scrollPos, behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback((href) => {
    const target = href === '#top' ? 0 : document.querySelector(href);
    if (lenisRef.current) {
      if (target === 0) {
        lenisRef.current.scrollTo(0, { duration: 1.25 });
      } else if (target) {
        lenisRef.current.scrollTo(target, { offset: -20, duration: 1.15 });
      }
    } else if (target === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleModalChange = useCallback((isOpen) => {
    modalOpenRef.current = isOpen;
    if (isOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else if (bootPhaseRef.current === 'ready') {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      lenisRef.current?.resize();
      lenisRef.current?.start();
    }
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      {bootPhase !== 'ready' && (
        <TerminalPreloader
          onRevealStart={handleBootRevealStart}
          onComplete={handleBootComplete}
        />
      )}

      <CustomCursor />
      <CircuitBackground />

      <div ref={navWrapRef} className="relative z-50">
        <Navbar
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
      </div>

      <main className="relative z-10">
        <IntroSequence
          navRef={navWrapRef}
          onSkipToMain={handleSkipToMain}
          bootPhase={bootPhase}
        >
          <Hero onNavigate={handleNavigate} />
        </IntroSequence>

        <TelemetryMarquee />
        <Suspense fallback={<SectionFallback />}>
          <BelowFoldSections
            onModalChange={handleModalChange}
            onScrollTop={() => handleNavigate('#top')}
          />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
