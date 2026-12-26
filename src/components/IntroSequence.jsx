import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Calligraphic inline SVG strokes for the "R Mitra" signature with an underline flourish.
 * Ordered sequentially for stroke-by-stroke drawing scrubbed to scroll (10% -> 60%).
 */
const SIGNATURE_STROKES = [
  {
    id: 'sig-r',
    d: 'M 72 152 C 74 114, 79 68, 86 38 C 89 27, 102 22, 122 24 C 154 27, 174 44, 168 68 C 162 90, 124 98, 92 94 C 108 98, 128 118, 152 146 C 160 156, 170 158, 180 150',
    weight: 1.45,
  },
  {
    id: 'sig-m',
    d: 'M 218 144 C 224 108, 232 62, 240 42 C 244 33, 250 38, 252 60 C 254 88, 256 116, 262 122 C 268 128, 286 74, 298 46 C 304 34, 310 38, 309 64 C 307 96, 304 128, 312 140 C 318 148, 329 144, 336 130',
    weight: 1.55,
  },
  {
    id: 'sig-itra',
    d: 'M 336 130 C 342 118, 349 98, 352 94 C 348 112, 347 132, 354 138 C 362 145, 376 122, 392 70 C 397 54, 401 44, 400 56 C 396 86, 392 122, 398 136 C 403 147, 417 140, 427 116 C 433 102, 439 92, 444 96 C 448 100, 442 122, 441 134 C 440 144, 449 142, 464 118 C 474 102, 488 94, 496 102 C 503 109, 496 128, 480 134 C 466 139, 458 128, 468 114 C 476 102, 492 98, 498 104 C 495 120, 494 136, 504 140 C 516 144, 536 128, 558 104',
    weight: 1.65,
  },
  {
    id: 'sig-accents',
    d: 'M 374 80 L 424 73 M 355 74 L 357 72',
    weight: 0.35,
  },
  {
    id: 'sig-underline',
    d: 'M 64 176 C 176 164, 346 154, 520 156 C 556 156.5, 586 158, 608 163 C 584 164, 540 165, 492 169',
    weight: 1.25,
  },
];

const IntroSequence = ({
  children,
  navRef,
  onSkipToMain,
  bootPhase = 'ready',
  portraitSrc = '/assets/portrait.png',
}) => {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const flickerLayerRef = useRef(null);
  const flickerAuraRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitGlowRef = useRef(null);
  const introHudTopRef = useRef(null);
  const scrollCueRef = useRef(null);
  const sigWrapRef = useRef(null);
  const heroLayerRef = useRef(null);
  const progressBarRef = useRef(null);
  const skipBtnRef = useRef(null);
  const hasFlickeredRef = useRef(false);

  // One-shot flickering light power-on animation after TerminalPreloader finishes
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layer = flickerLayerRef.current;
    const aura = flickerAuraRef.current;
    if (!layer) return;

    if (reduced) {
      gsap.set(layer, { opacity: 1, filter: 'brightness(1)' });
      if (aura) gsap.set(aura, { opacity: 0.7 });
      return;
    }

    if (bootPhase === 'loading') {
      gsap.set(layer, { opacity: 0, filter: 'brightness(1.4)' });
      if (aura) gsap.set(aura, { opacity: 0, scale: 0.9 });
      return;
    }

    if (bootPhase === 'flicker' && !hasFlickeredRef.current) {
      hasFlickeredRef.current = true;
      const ftl = gsap.timeline();
      ftl
        .to(layer, { opacity: 0.85, filter: 'brightness(1.32)', duration: 0.06, ease: 'none' })
        .to(layer, { opacity: 0.1, filter: 'brightness(0.75)', duration: 0.07, ease: 'none' })
        .to(layer, { opacity: 1, filter: 'brightness(1.42)', duration: 0.09, ease: 'none' })
        .to(layer, { opacity: 0.35, filter: 'brightness(0.9)', duration: 0.08, ease: 'none' })
        .to(layer, { opacity: 0.94, filter: 'brightness(1.25)', duration: 0.06, ease: 'none' })
        .to(layer, { opacity: 0.52, filter: 'brightness(1.0)', duration: 0.05, ease: 'none' })
        .to(layer, { opacity: 1, filter: 'brightness(1)', duration: 0.29, ease: 'power2.out' });

      if (aura) {
        gsap
          .timeline()
          .to(aura, { opacity: 0.95, scale: 1.12, duration: 0.06, ease: 'none' })
          .to(aura, { opacity: 0.12, scale: 0.96, duration: 0.07, ease: 'none' })
          .to(aura, { opacity: 1.0, scale: 1.18, duration: 0.09, ease: 'none' })
          .to(aura, { opacity: 0.3, scale: 1.0, duration: 0.08, ease: 'none' })
          .to(aura, { opacity: 0.92, scale: 1.12, duration: 0.06, ease: 'none' })
          .to(aura, { opacity: 0.72, scale: 1.0, duration: 0.34, ease: 'power2.out' });
      }
    } else if (bootPhase === 'ready' && !hasFlickeredRef.current) {
      hasFlickeredRef.current = true;
      gsap.set(layer, { opacity: 1, filter: 'brightness(1)' });
      if (aura) gsap.set(aura, { opacity: 0.72, scale: 1 });
    }
  }, [bootPhase]);

  // Pinned reversible ScrollTrigger timeline:
  // 0% -> 10%: Portrait centered on dark canvas
  // 10% -> 60%: Handwritten signature writes stroke-by-stroke underneath the face
  // 60% -> 100%: Portrait & signature crossfade cleanly into Hero & Navbar
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const strokePaths = sigWrapRef.current?.querySelectorAll('[data-sig-stroke]') || [];
      const glowPaths = sigWrapRef.current?.querySelectorAll('[data-sig-glow]') || [];

      if (reduced) {
        gsap.set(
          [
            portraitWrapRef.current,
            sigWrapRef.current,
            scrollCueRef.current,
            introHudTopRef.current,
            skipBtnRef.current,
          ],
          { autoAlpha: 0, display: 'none' }
        );
        gsap.set(heroLayerRef.current, { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto' });
        if (navRef?.current) gsap.set(navRef.current, { opacity: 1, pointerEvents: 'auto' });
        return;
      }

      // Signature strokes start completely hidden
      [...strokePaths, ...glowPaths].forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0,
        });
      });

      gsap.set(heroLayerRef.current, {
        opacity: 0,
        y: 28,
        scale: 0.985,
        pointerEvents: 'none',
      });
      if (navRef?.current) {
        gsap.set(navRef.current, { opacity: 0, pointerEvents: 'none' });
      }
      gsap.set(sigWrapRef.current, { opacity: 0, y: 12 });
      gsap.set(progressBarRef.current, { scaleX: 0 });
      gsap.set(portraitWrapRef.current, { opacity: 1, scale: 1, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const heroActive = self.progress >= 0.72;
            if (heroLayerRef.current) {
              heroLayerRef.current.style.pointerEvents = heroActive ? 'auto' : 'none';
            }
            if (navRef?.current) {
              navRef.current.style.pointerEvents = heroActive ? 'auto' : 'none';
            }
            if (skipBtnRef.current) {
              skipBtnRef.current.style.pointerEvents = self.progress < 0.58 ? 'auto' : 'none';
            }
          },
        },
      });

      // Bottom scrubbed progress trace
      tl.to(progressBarRef.current, { scaleX: 1, duration: 1.0, ease: 'none' }, 0);

      // Phase 1 -> 2: Clear scroll cue & top telemetry
      tl.to(
        [scrollCueRef.current, introHudTopRef.current],
        { opacity: 0, y: -10, duration: 0.1, ease: 'power2.in' },
        0.04
      );

      // === PHASE 2 (0.10 -> 0.60): Clear-Face Portrait + Signature Draw Underneath ===
      tl.to(
        portraitWrapRef.current,
        { opacity: 0.88, scale: 0.98, duration: 0.4, ease: 'power2.inOut' },
        0.1
      );

      tl.to(
        portraitGlowRef.current,
        { opacity: 0.9, scale: 1.08, duration: 0.45, ease: 'sine.inOut' },
        0.1
      );

      tl.to(
        sigWrapRef.current,
        { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
        0.1
      );

      const totalWeight = SIGNATURE_STROKES.reduce((sum, s) => sum + s.weight, 0);
      let cursor = 0.1;
      SIGNATURE_STROKES.forEach((stroke, i) => {
        const segDur = (stroke.weight / totalWeight) * 0.5;
        const targets = [strokePaths[i], glowPaths[i]].filter(Boolean);
        if (targets.length) {
          tl.to(targets, { opacity: 1, duration: 0.008, ease: 'none' }, cursor);
          tl.to(
            targets,
            {
              strokeDashoffset: 0,
              duration: segDur,
              ease: i === SIGNATURE_STROKES.length - 1 ? 'power2.inOut' : 'none',
            },
            cursor
          );
        }
        cursor += segDur;
      });

      // === PHASE 3 (0.60 -> 1.00): Crossfade Portrait & Signature -> Hero & Navbar ===
      tl.to(skipBtnRef.current, { opacity: 0, duration: 0.1, ease: 'power2.in' }, 0.59);

      tl.to(
        sigWrapRef.current,
        { opacity: 0, y: -26, scale: 1.02, duration: 0.25, ease: 'power2.inOut' },
        0.6
      );

      tl.to(
        portraitWrapRef.current,
        { opacity: 0, y: -24, scale: 0.94, duration: 0.26, ease: 'power2.inOut' },
        0.6
      );

      tl.to(
        portraitGlowRef.current,
        { opacity: 0.1, scale: 0.82, duration: 0.28, ease: 'power2.inOut' },
        0.6
      );

      tl.to(
        heroLayerRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out' },
        0.64
      );

      if (navRef?.current) {
        tl.to(navRef.current, { opacity: 1, duration: 0.26, ease: 'power2.out' }, 0.72);
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [navRef]);

  const handleSkip = () => {
    const target = ScrollTrigger.getAll().find(
      (st) => st.trigger === stageRef.current
    );
    if (onSkipToMain && target) {
      onSkipToMain(target.end);
    } else if (target) {
      window.scrollTo({ top: target.end, behavior: 'smooth' });
    }
  };

  return (
    <div id="top" ref={wrapperRef} className="relative z-20 w-full">
      <div
        ref={stageRef}
        id="intro-stage"
        className="relative h-svh w-full overflow-hidden bg-[var(--bg)] transition-colors duration-300"
      >
        {/* Ambient Blurred Cobalt Aura behind Portrait */}
        <div
          ref={portraitGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[72svh] w-[72svh] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <div
            ref={flickerAuraRef}
            className="h-full w-full rounded-full opacity-0 blur-[58px]"
            style={{ background: 'var(--portrait-aura)' }}
          />
        </div>

        {/* Soft Container Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              'radial-gradient(ellipse 75% 78% at 50% 48%, transparent 40%, var(--vignette-edge) 100%)',
          }}
        />

        {/* Minimal Top Intro Telemetry */}
        <div
          ref={introHudTopRef}
          className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-6 font-mono text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase sm:px-8 lg:px-14"
        >
          <span className="flex items-center gap-2.5 border border-[var(--border-pcb)] bg-[var(--surface-glass)] py-1.5 pl-1.5 pr-3 backdrop-blur-md">
            <span className="flex h-7 w-7 items-center justify-center border border-[#1E6BFF]/45 bg-[var(--bg)] font-display text-xs font-extrabold text-[var(--text)]">
              {PROFILE.monogram}
            </span>
            <span className="hidden text-[var(--text)] sm:inline">IDENTITY // {PROFILE.name}</span>
          </span>
          <span className="flex items-center gap-2 border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3 py-2 text-[var(--accent-bright)] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E6BFF] animate-led-pulse dark:bg-[#38BDF8]" />
            <span>{PROFILE.status}</span>
          </span>
        </div>

        {/* PHASE 1 & 2: Smoothly Feathered, Blended Portrait */}
        <div
          ref={portraitWrapRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center will-change-transform"
        >
          <div
            ref={flickerLayerRef}
            className="relative flex h-full w-full items-end justify-center pb-[18svh] pt-14 will-change-transform sm:pb-0 sm:pt-10"
            style={{ opacity: bootPhase === 'loading' ? 0 : 1 }}
          >
            <div
              aria-hidden="true"
              className="absolute bottom-[18svh] h-[54svh] w-[50svh] max-w-[86vw] rounded-full blur-[52px] sm:bottom-[10%] sm:h-[62svh]"
              style={{ background: 'var(--portrait-aura)' }}
            />

            <div className="relative z-10 flex items-end justify-center [mask-image:linear-gradient(to_bottom,black_66%,transparent_98%)]">
              <img
                src={portraitSrc}
                alt="Rajat Mitra Portrait"
                className="h-[58svh] max-h-[800px] w-auto max-w-[92vw] select-none object-contain object-bottom [mask-image:radial-gradient(ellipse_68%_72%_at_50%_42%,black_52%,transparent_96%)] sm:h-[78svh] sm:max-w-[94vw]"
                style={{ filter: 'var(--portrait-filter)' }}
              />
            </div>
          </div>
        </div>

        {/* PHASE 2: Handwritten Calligraphic Signature Directly Underneath the Face */}
        <div
          ref={sigWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[13svh] z-20 flex flex-col items-center px-6 will-change-transform sm:bottom-[10svh] lg:bottom-[11svh]"
          style={{ opacity: 0 }}
        >
          <div className="relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[540px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-5 rounded-full blur-[34px]"
              style={{ background: 'var(--sig-backing)' }}
            />

            <svg
              viewBox="0 0 640 210"
              className="relative z-10 h-auto w-full overflow-visible"
              fill="none"
            >
              <defs>
                <filter id="cobaltSigGlow" x="-25%" y="-35%" width="150%" height="170%">
                  <feGaussianBlur stdDeviation="5.5" result="blurWide" />
                  <feColorMatrix
                    in="blurWide"
                    type="matrix"
                    values="0 0 0 0 0.12  0 0 0 0 0.42  0 0 0 0 1  0 0 0 0.95 0"
                    result="cobaltHalo"
                  />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blurTight" />
                  <feMerge>
                    <feMergeNode in="cobaltHalo" />
                    <feMergeNode in="blurTight" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="sigCoreGrad" x1="60" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" style={{ stopColor: 'var(--sig-core-start)' }} />
                  <stop offset="55%" style={{ stopColor: 'var(--sig-core-mid)' }} />
                  <stop offset="100%" style={{ stopColor: 'var(--sig-core-end)' }} />
                </linearGradient>
                <linearGradient id="sigGlowGrad" x1="60" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E6BFF" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#1E6BFF" />
                </linearGradient>
              </defs>

              {/* Wide electric cobalt ambient under-stroke */}
              <g filter="url(#cobaltSigGlow)" style={{ opacity: 'var(--sig-glow-opacity)' }}>
                {SIGNATURE_STROKES.map((s) => (
                  <path
                    key={`g-${s.id}`}
                    data-sig-glow
                    d={s.d}
                    stroke="url(#sigGlowGrad)"
                    strokeWidth={s.id === 'sig-underline' ? 6.5 : 8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.88"
                  />
                ))}
              </g>

              {/* Razor-sharp core ink stroke (white-hot dark mode, deep cobalt/slate light mode) */}
              <g>
                {SIGNATURE_STROKES.map((s) => (
                  <path
                    key={s.id}
                    data-sig-stroke
                    d={s.d}
                    stroke="url(#sigCoreGrad)"
                    strokeWidth={s.id === 'sig-underline' ? 3.2 : 4.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </g>
            </svg>

            <div className="relative z-10 mt-1 flex items-center justify-center gap-3 font-mono text-[9.5px] tracking-[0.26em] text-[var(--accent-bright)] uppercase">
              <span className="h-px w-6 bg-[#1E6BFF]/60" />
              <span>AI/ML · IOT · 3D</span>
              <span className="h-px w-6 bg-[#1E6BFF]/60" />
            </div>
          </div>
        </div>

        {/* PHASE 1: Bottom Scroll Cue */}
        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex flex-col items-center gap-2.5"
        >
          <span className="border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.28em] text-[var(--text)] uppercase backdrop-blur-md sm:text-[11px]">
            SCROLL TO INITIALIZE
          </span>
          <div className="relative h-8 w-[1.5px] overflow-hidden bg-[#1E6BFF]/30">
            <span className="animate-scroll-drop absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[#38BDF8] to-[#1E6BFF]" />
          </div>
        </div>

        {/* Subtle Skip Intro Action */}
        <button
          ref={skipBtnRef}
          type="button"
          onClick={handleSkip}
          data-cursor-label="SKIP"
          className="absolute bottom-7 right-5 z-40 border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-[var(--text-muted)] uppercase backdrop-blur-sm transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--text)] sm:right-8 lg:right-14"
        >
          SKIP ↓
        </button>

        {/* PHASE 3: Main Portfolio Hero Crossfade Target */}
        <div
          ref={heroLayerRef}
          className="absolute inset-0 z-30 flex flex-col will-change-transform"
          style={{ opacity: 0, pointerEvents: 'none' }}
        >
          {children}
        </div>

        {/* Thin Scrubbed Bottom Progress Trace */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-[2px] bg-[#1E6BFF]/12"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-gradient-to-r from-[#0047AB] via-[#1E6BFF] to-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
};

export default IntroSequence;
