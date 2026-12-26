import { useEffect, useRef } from 'react';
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
    // 1. Capital "R" stem, upper bowl loop, and diagonal leg sweeping into baseline
    id: 'sig-r',
    d: 'M 72 152 C 74 114, 79 68, 86 38 C 89 27, 102 22, 122 24 C 154 27, 174 44, 168 68 C 162 90, 124 98, 92 94 C 108 98, 128 118, 152 146 C 160 156, 170 158, 180 150',
    weight: 1.45,
  },
  {
    // 2. Expressive cursive "M" opening stroke and twin peaks
    id: 'sig-m',
    d: 'M 218 144 C 224 108, 232 62, 240 42 C 244 33, 250 38, 252 60 C 254 88, 256 116, 262 122 C 268 128, 286 74, 298 46 C 304 34, 310 38, 309 64 C 307 96, 304 128, 312 140 C 318 148, 329 144, 336 130',
    weight: 1.55,
  },
  {
    // 3. Connected cursive "itra" flowing cleanly to a trailing flick
    id: 'sig-itra',
    d: 'M 336 130 C 342 118, 349 98, 352 94 C 348 112, 347 132, 354 138 C 362 145, 376 122, 392 70 C 397 54, 401 44, 400 56 C 396 86, 392 122, 398 136 C 403 147, 417 140, 427 116 C 433 102, 439 92, 444 96 C 448 100, 442 122, 441 134 C 440 144, 449 142, 464 118 C 474 102, 488 94, 496 102 C 503 109, 496 128, 480 134 C 466 139, 458 128, 468 114 C 476 102, 492 98, 498 104 C 495 120, 494 136, 504 140 C 516 144, 536 128, 558 104',
    weight: 1.65,
  },
  {
    // 4. "t" crossbar + subtle "i" dot accent
    id: 'sig-accents',
    d: 'M 374 80 L 424 73 M 355 74 L 357 72',
    weight: 0.35,
  },
  {
    // 5. Dramatic underline flourish sweep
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
  // Outer ref exclusively drives the one-shot fluorescent power-on flicker (zero scroll collision)
  const flickerLayerRef = useRef(null);
  const flickerAuraRef = useRef(null);
  // Inner refs exclusively driven by the pinned reversible ScrollTrigger timeline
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
      // Fluorescent tube / hologram ignition flicker: 0 -> 0.85 -> 0.1 -> 1 -> 0.35 -> 0.92 -> 1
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
          .to(aura, { opacity: 0.65, scale: 1.0, duration: 0.34, ease: 'power2.out' });
      }
    } else if (bootPhase === 'ready' && !hasFlickeredRef.current) {
      hasFlickeredRef.current = true;
      gsap.set(layer, { opacity: 1, filter: 'brightness(1)' });
      if (aura) gsap.set(aura, { opacity: 0.65, scale: 1 });
    }
  }, [bootPhase]);

  // Pinned reversible ScrollTrigger timeline (Portrait -> Signature Under Face -> Main Site)
  useEffect(() => {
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

      // Phase 1 -> 2: Gently clear bottom scroll cue & top telemetry so signature has room
      tl.to(
        [scrollCueRef.current, introHudTopRef.current],
        { opacity: 0, y: -10, duration: 0.1, ease: 'power2.in' },
        0.04
      );

      // Phase 2 (10% -> 60%): Keep portrait face CLEAR (only subtle dimming/pullback)
      tl.to(
        portraitWrapRef.current,
        { opacity: 0.86, scale: 0.98, duration: 0.4, ease: 'power2.inOut' },
        0.1
      );

      tl.to(
        portraitGlowRef.current,
        { opacity: 0.92, scale: 1.1, duration: 0.45, ease: 'sine.inOut' },
        0.1
      );

      // Reveal signature cleanly directly underneath the face
      tl.to(
        sigWrapRef.current,
        { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' },
        0.1
      );

      // Write calligraphic "R Mitra" signature stroke-by-stroke across 0.10 -> 0.60 (span = 0.50)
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

      // Phase 3 (60% -> 100%): Fade out portrait & signature together, crossfade Hero in place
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
        { opacity: 0.1, scale: 0.85, duration: 0.28, ease: 'power2.inOut' },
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
        className="relative h-svh w-full overflow-hidden bg-[#05060A]"
      >
        {/* Subtle Intro Circuitry Grid */}
        <div className="pcb-micro-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_80%)]" />
        <div className="pcb-via-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />

        {/* Ambient Blurred Cobalt + Obsidian Aura behind Portrait (scroll-linked) */}
        <div
          ref={portraitGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[72svh] w-[72svh] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        >
          <div
            ref={flickerAuraRef}
            className="h-full w-full rounded-full opacity-0 blur-[58px]"
            style={{
              background:
                'radial-gradient(circle, rgba(30, 107, 255, 0.5) 0%, rgba(0, 71, 171, 0.3) 40%, rgba(56, 189, 248, 0.1) 60%, transparent 78%)',
            }}
          />
        </div>

        {/* Soft Container Edge Vignette to blend background seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(ellipse 75% 78% at 50% 48%, transparent 38%, rgba(5, 6, 10, 0.85) 100%)',
          }}
        />

        {/* Subtle Circuit Reticle Rings */}
        <svg
          viewBox="0 0 800 800"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(86svh,820px)] w-[min(86svh,820px)] -translate-x-1/2 -translate-y-1/2 opacity-35"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="400"
            cy="400"
            r="340"
            stroke="rgba(30, 107, 255, 0.18)"
            strokeWidth="1"
            strokeDasharray="6 14"
          />
          <circle cx="400" cy="400" r="268" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="1" />
          <path
            d="M58 400 H120 M680 400 H742 M400 58 V116 M400 684 V742"
            stroke="#1E6BFF"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </svg>

        {/* Minimal Top Intro Telemetry */}
        <div
          ref={introHudTopRef}
          className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-7 font-mono text-[10px] tracking-[0.22em] text-[#94A3B8] uppercase sm:px-8 lg:px-14"
        >
          <span className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center border border-[#1E6BFF]/45 bg-[#0C101A]/90 font-display text-xs font-extrabold text-[#F8FAFC]">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">IDENTITY // {PROFILE.name}</span>
          </span>
          <span className="flex items-center gap-2 text-[#38BDF8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
            <span>{PROFILE.status}</span>
          </span>
        </div>

        {/* PHASE 1 & 2: Smoothly Feathered, Blended & Cobalt-Graded Portrait */}
        <div
          ref={portraitWrapRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center will-change-transform"
        >
          {/* Dedicated flicker layer so boot flicker never collides with ScrollTrigger */}
          <div
            ref={flickerLayerRef}
            className="relative flex h-full w-full items-end justify-center pb-[18svh] pt-14 will-change-transform sm:pb-0 sm:pt-10"
            style={{ opacity: bootPhase === 'loading' ? 0 : 1 }}
          >
            {/* Heavily blurred ambient cobalt/obsidian backdrop strictly hugging silhouette */}
            <div
              aria-hidden="true"
              className="absolute bottom-[18svh] h-[54svh] w-[50svh] max-w-[86vw] rounded-full blur-[52px] sm:bottom-[10%] sm:h-[62svh]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 42%, rgba(30, 107, 255, 0.36) 0%, rgba(0, 71, 171, 0.22) 48%, transparent 76%)',
              }}
            />

            {/* Outer bottom-fade mask container */}
            <div
              className="relative z-10 flex items-end justify-center [mask-image:linear-gradient(to_bottom,black_66%,transparent_98%)]"
            >
              {/* Inner radial feathered edge mask so shoulders & outer halo melt into #05060A */}
              <img
                src={portraitSrc}
                alt="Rajat Mitra Portrait"
                className="h-[58svh] max-h-[800px] w-auto max-w-[92vw] select-none object-contain object-bottom [filter:contrast(1.06)_brightness(0.94)_saturate(0.95)_drop-shadow(0_0_34px_rgba(30,107,255,0.42))_drop-shadow(0_-6px_22px_rgba(56,189,248,0.22))] [mask-image:radial-gradient(ellipse_68%_72%_at_50%_42%,black_52%,transparent_96%)] sm:h-[78svh] sm:max-w-[94vw]"
              />
            </div>
          </div>
        </div>

        {/* PHASE 2: Handwritten Signature Positioned Directly Underneath the Face */}
        <div
          ref={sigWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[13svh] z-20 flex flex-col items-center px-6 will-change-transform sm:bottom-[10svh] lg:bottom-[11svh]"
          style={{ opacity: 0 }}
        >
          {/* Soft dark radial halo strictly under signature for crisp legibility over turtleneck/chest */}
          <div className="relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[540px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-5 rounded-full blur-[34px]"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(5, 6, 10, 0.72) 0%, rgba(0, 71, 171, 0.16) 52%, transparent 78%)',
              }}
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
                  <stop offset="0%" stopColor="#F8FAFC" />
                  <stop offset="55%" stopColor="#E0F2FE" />
                  <stop offset="100%" stopColor="#F8FAFC" />
                </linearGradient>
                <linearGradient id="sigGlowGrad" x1="60" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E6BFF" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#1E6BFF" />
                </linearGradient>
              </defs>

              {/* Wide electric cobalt ambient under-stroke */}
              <g filter="url(#cobaltSigGlow)">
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

              {/* Razor-sharp luminous core ink stroke */}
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

            <div className="relative z-10 mt-1 flex items-center justify-center gap-3 font-mono text-[9.5px] tracking-[0.26em] text-[#38BDF8]/90 uppercase">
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
          <span className="border border-[#1E6BFF]/25 bg-[#05060A]/75 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.28em] text-[#F8FAFC] uppercase backdrop-blur-md sm:text-[11px]">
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
          className="absolute bottom-7 right-5 z-40 border border-[#1E6BFF]/30 bg-[#0C101A]/75 px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-[#94A3B8] uppercase backdrop-blur-sm transition-colors hover:border-[#38BDF8] hover:text-[#F8FAFC] sm:right-8 lg:right-14"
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
