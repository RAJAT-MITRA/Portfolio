import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/CustomCursor';
import CircuitBackground, { CircuitDivider } from './components/CircuitBackground';
import Navbar from './components/Navbar';
import TerminalPreloader from './components/TerminalPreloader';
import IntroSequence from './components/IntroSequence';
import Hero from './components/Hero';
import TelemetryMarquee from './components/TelemetryMarquee';
import Projects from './components/Projects';
import SkillsMatrix from './components/SkillsMatrix';
import Timeline from './components/Timeline';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef = useRef(null);
  const navWrapRef = useRef(null);
  const [bootPhase, setBootPhase] = useState('loading'); // 'loading' -> 'flicker' -> 'ready'
  const bootPhaseRef = useRef('loading');
  const modalOpenRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    // Keep Lenis paused strictly while initial TerminalPreloader owns the viewport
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

  const handleBootRevealStart = useCallback(() => {
    bootPhaseRef.current = 'flicker';
    setBootPhase('flicker');
  }, []);

  const handleBootComplete = useCallback(() => {
    bootPhaseRef.current = 'ready';
    setBootPhase('ready');
    if (!modalOpenRef.current) {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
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
    } else if (bootPhaseRef.current === 'ready') {
      lenisRef.current?.start();
      document.body.style.overflow = '';
    }
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[#05060A] text-[#F8FAFC]">
      {bootPhase !== 'ready' && (
        <TerminalPreloader
          onRevealStart={handleBootRevealStart}
          onComplete={handleBootComplete}
        />
      )}

      <CustomCursor />
      <CircuitBackground />

      {/* Navbar wrapper fades in smoothly as IntroSequence transitions into Hero */}
      <div ref={navWrapRef} className="relative z-50">
        <Navbar onNavigate={handleNavigate} />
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
        <Projects onModalChange={handleModalChange} />
        <CircuitDivider index="02" label="SYSTEM_BUS // MATRIX_LINK" />
        <SkillsMatrix />
        <CircuitDivider index="03" label="CHRONOLOGY_BUS // MILESTONES" flip />
        <Timeline />
        <CircuitDivider index="04" label="UPLINK_BUS // CONTACT" />
      </main>

      <Contact onScrollTop={() => handleNavigate('#top')} />
    </div>
  );
}

export default App;
