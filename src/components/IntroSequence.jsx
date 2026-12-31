import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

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
  portraitSrc = '/assets/portrait.webp',
}) => {
  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const lockedForegroundRef = useRef(null);
  const lockedWidthRef = useRef(0);
  const heroStageRef = useRef(null);
  const flickerLayerRef = useRef(null);
  const flickerAuraRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const portraitImgRef = useRef(null);
  const portraitGlowRef = useRef(null);
  const introHudTopRef = useRef(null);
  const scrollCueRef = useRef(null);
  const sigWrapRef = useRef(null);
  const progressBarRef = useRef(null);
  const skipBtnRef = useRef(null);
  const bootPhaseRef = useRef(bootPhase);

  // Lock foreground height on mobile to initial viewport height so URL bar & bottom toolbar
  // collapsing never shifts the portrait, signature, or scroll cue vertically.
  useLayoutEffect(() => {
    const el = lockedForegroundRef.current;
    if (!el) return;
    let orientTimer = null;

    const isMobileViewport = () =>
      window.innerWidth < 768 ||
      (window.matchMedia('(pointer: coarse)').matches &&
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches);

    const applyLockedHeight = () => {
      lockedWidthRef.current = window.innerWidth;
      if (isMobileViewport()) {
        el.style.height = `${window.innerHeight}px`;
      } else {
        el.style.height = '';
      }
    };

    const onResize = () => {
      // Strictly ignore vertical-only resizes caused by dynamic mobile browser toolbars
      if (window.innerWidth === lockedWidthRef.current) return;
      applyLockedHeight();
    };

    const onOrientationChange = () => {
      clearTimeout(orientTimer);
      orientTimer = setTimeout(applyLockedHeight, 180);
    };

    applyLockedHeight();
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientationChange, { passive: true });

    return () => {
      clearTimeout(orientTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientationChange);
    };
  }, []);

  useEffect(() => {
    bootPhaseRef.current = bootPhase;
    if (stageRef.current && bootPhase === 'flicker') {
      stageRef.current.style.visibility = 'visible';
      stageRef.current.style.opacity = '1';
    }
  }, [bootPhase]);

  // Fixed full-viewport intro overlay + normal-flow scroll track (pin: false):
  // Immune to mobile address-bar collapse/expand & momentum scroll drift.
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.scrollY !== 0) {
      window.scrollTo(0, 0);
    }
    if (portraitWrapRef.current) gsap.set(portraitWrapRef.current, { opacity: 1, scale: 1, y: 0 });
    if (portraitImgRef.current) gsap.set(portraitImgRef.current, { opacity: 1 });

    const mm = gsap.matchMedia(wrapperRef);

    const buildTrackTimeline = () => {
      const strokePaths = sigWrapRef.current?.querySelectorAll('[data-sig-stroke]') || [];
      const glowPaths = sigWrapRef.current?.querySelectorAll('[data-sig-glow]') || [];
      const haloPaths = sigWrapRef.current?.querySelectorAll('[data-sig-halo]') || [];

      [...strokePaths, ...glowPaths, ...haloPaths].forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0,
        });
      });

      gsap.set(stageRef.current, {
        opacity: bootPhaseRef.current === 'loading' ? 0 : 1,
        visibility: bootPhaseRef.current === 'loading' ? 'hidden' : 'visible',
        pointerEvents: bootPhaseRef.current === 'loading' ? 'none' : 'auto',
      });
      gsap.set(heroStageRef.current, { pointerEvents: 'none' });
      if (navRef?.current) {
        gsap.set(navRef.current, { opacity: 0, pointerEvents: 'none' });
      }
      gsap.set(sigWrapRef.current, { opacity: 0, visibility: 'visible', y: 12, scale: 1 });
      gsap.set(progressBarRef.current, { scaleX: 0 });
      gsap.set(portraitWrapRef.current, { opacity: 1, visibility: 'visible', scale: 1, y: 0 });
      gsap.set(portraitGlowRef.current, { opacity: 1, visibility: 'visible', scale: 1 });
      gsap.set([scrollCueRef.current, introHudTopRef.current], {
        opacity: 1,
        visibility: 'visible',
        y: 0,
      });
      gsap.set(skipBtnRef.current, { opacity: 1, visibility: 'visible', pointerEvents: 'auto' });
      if (portraitImgRef.current) gsap.set(portraitImgRef.current, { opacity: 1 });

      // Only toggle visibility & pointerEvents outside GSAP so scrub tweens keep exact start/end opacity
      const syncStageVisibility = (p) => {
        const stageHidden = p >= 0.96;
        const actorsHidden = p >= 0.8;
        const heroActive = p >= 0.7;

        if (stageRef.current && bootPhaseRef.current !== 'loading') {
          stageRef.current.style.visibility = stageHidden ? 'hidden' : 'visible';
          stageRef.current.style.pointerEvents = !stageHidden && p < 0.66 ? 'auto' : 'none';
        }

        for (const el of [
          portraitWrapRef.current,
          sigWrapRef.current,
          portraitGlowRef.current,
          scrollCueRef.current,
          introHudTopRef.current,
        ]) {
          if (el) el.style.visibility = actorsHidden ? 'hidden' : 'visible';
        }

        if (skipBtnRef.current) {
          skipBtnRef.current.style.visibility = actorsHidden ? 'hidden' : 'visible';
          skipBtnRef.current.style.pointerEvents = !actorsHidden && p < 0.58 ? 'auto' : 'none';
        }

        if (heroStageRef.current) {
          heroStageRef.current.style.pointerEvents = heroActive ? 'auto' : 'none';
        }

        if (navRef?.current) {
          navRef.current.style.pointerEvents = heroActive ? 'auto' : 'none';
        }
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          pin: false,
          invalidateOnRefresh: false,
          onLeave: () => syncStageVisibility(1),
          onLeaveBack: () => syncStageVisibility(0),
          onEnterBack: (self) => syncStageVisibility(self.progress),
          onUpdate: (self) => syncStageVisibility(self.progress),
        },
      });

      // Sync initial visibility immediately at mount
      syncStageVisibility(0);

      tl.to(progressBarRef.current, { scaleX: 1, duration: 1.0, ease: 'none' }, 0);
      tl.fromTo(
        [scrollCueRef.current, introHudTopRef.current],
        { opacity: 1, y: 0 },
        { opacity: 0, y: -10, duration: 0.1, ease: 'power2.in', immediateRender: false },
        0.04
      );
      tl.fromTo(
        portraitWrapRef.current,
        { opacity: 1, scale: 1, y: 0 },
        { opacity: 0.88, scale: 0.98, y: 0, duration: 0.4, ease: 'power2.inOut', immediateRender: false },
        0.1
      );
      tl.fromTo(
        portraitGlowRef.current,
        { opacity: 1, scale: 1 },
        { opacity: 0.9, scale: 1.08, duration: 0.45, ease: 'sine.inOut', immediateRender: false },
        0.1
      );
      tl.fromTo(
        sigWrapRef.current,
        { opacity: 0, y: 12, scale: 1 },
        { opacity: 1, y: 0, scale: 1, duration: 0.06, ease: 'power2.out', immediateRender: false },
        0.1
      );

      const totalWeight = SIGNATURE_STROKES.reduce((sum, s) => sum + s.weight, 0);
      let cursor = 0.1;
      SIGNATURE_STROKES.forEach((stroke, i) => {
        const segDur = (stroke.weight / totalWeight) * 0.5;
        const targets = [strokePaths[i], glowPaths[i], haloPaths[i]].filter(Boolean);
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

      // Phase 3a: Portrait, signature & glow clear completely before the fixed stage dissolves
      tl.fromTo(
        skipBtnRef.current,
        { opacity: 1 },
        { opacity: 0, duration: 0.08, ease: 'power2.in', immediateRender: false },
        0.58
      );
      tl.fromTo(
        sigWrapRef.current,
        { opacity: 1, y: 0, scale: 1 },
        { opacity: 0, y: -24, scale: 1.02, duration: 0.18, ease: 'power2.inOut', immediateRender: false },
        0.6
      );
      tl.fromTo(
        portraitWrapRef.current,
        { opacity: 0.88, y: 0, scale: 0.98 },
        { opacity: 0, y: -22, scale: 0.94, duration: 0.18, ease: 'power2.inOut', immediateRender: false },
        0.6
      );
      tl.fromTo(
        portraitGlowRef.current,
        { opacity: 0.9, scale: 1.08 },
        { opacity: 0, scale: 0.82, duration: 0.18, ease: 'power2.inOut', immediateRender: false },
        0.6
      );

      // Phase 3b: Fade entire fixed intro stage to 0 to reveal Hero sitting directly underneath
      tl.fromTo(
        stageRef.current,
        { opacity: 1 },
        { opacity: 0, duration: 0.29, ease: 'power2.inOut', immediateRender: false },
        0.66
      );

      if (navRef?.current) {
        tl.fromTo(
          navRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: 'power2.out', immediateRender: false },
          0.72
        );
      }
    };

    mm.add(
      {
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduced } = context.conditions;
        if (reduced) {
          gsap.set(stageRef.current, { autoAlpha: 0, display: 'none' });
          gsap.set(heroStageRef.current, { pointerEvents: 'auto' });
          if (navRef?.current) gsap.set(navRef.current, { opacity: 1, pointerEvents: 'auto' });
          return;
        }
        buildTrackTimeline();
      }
    );

    return () => mm.revert();
  }, [navRef]);

  const handleSkip = () => {
    const wrapper = wrapperRef.current;
    const endPos = wrapper
      ? Math.max(0, wrapper.offsetTop + wrapper.offsetHeight - window.innerHeight)
      : Math.round(window.innerHeight * 2.5);
    if (onSkipToMain) {
      onSkipToMain(endPos);
    } else {
      window.scrollTo({ top: endPos, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      ref={wrapperRef}
      className="relative h-[260vh] w-full bg-[var(--bg)] supports-[height:100svh]:h-[260svh] md:h-[300vh] motion-reduce:h-auto"
    >
      {/* Underlying Hero Stage (sits cleanly beneath the fixed intro overlay and un-sticks naturally past 100%) */}
      <div
        ref={heroStageRef}
        className={`sticky top-0 z-20 flex h-screen w-full flex-col bg-[var(--bg)] supports-[height:100dvh]:h-[100dvh] motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-svh ${
          bootPhase === 'ready' ? 'visible' : 'invisible'
        }`}
      >
        {children}
      </div>

      {/* Full-Viewport Backdrop — expands seamlessly when mobile URL bar & bottom toolbar collapse */}
      <div
        ref={stageRef}
        id="intro-stage"
        className={`fixed inset-0 z-30 h-full w-full overflow-hidden bg-[var(--bg)] will-change-[opacity] transition-colors duration-300 ${
          bootPhase === 'loading' ? 'invisible opacity-0' : 'visible opacity-100'
        }`}
      >
        {/* Soft Container Edge Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              'radial-gradient(ellipse 75% 78% at 50% 48%, transparent 40%, var(--vignette-edge) 100%)',
          }}
        />

        {/* Locked-Height Foreground Wrapper — absolute inside fixed stage (no nested-fixed compositor jitter) */}
        <div
          ref={lockedForegroundRef}
          id="intro-foreground"
          className="absolute left-0 top-0 z-10 h-screen w-full overflow-hidden supports-[height:100svh]:h-[100svh]"
        >
          {/* Ambient Blurred Cobalt Aura behind Portrait (pure radial gradient — zero blur pass) */}
          <div
            ref={portraitGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[92%] max-w-[110vw] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <div
              ref={flickerAuraRef}
              className={`h-full w-full rounded-full ${
                bootPhase === 'loading'
                  ? 'opacity-0'
                  : bootPhase === 'flicker'
                    ? 'aura-flicker-in'
                    : 'opacity-[0.72]'
              }`}
              style={{ background: 'var(--portrait-aura)' }}
            />
          </div>

          {/* Minimal Top Intro Telemetry */}
          <div
            ref={introHudTopRef}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-5 pt-6 font-mono text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase sm:px-8 lg:px-14"
          >
            <span className="flex items-center gap-2.5 border border-[var(--border-pcb)] bg-[var(--surface-glass)] py-1.5 pl-1.5 pr-3">
              <span className="flex h-7 w-7 items-center justify-center border border-[#1E6BFF]/45 bg-[var(--bg)] font-display text-xs font-extrabold text-[var(--text)]">
                {PROFILE.monogram}
              </span>
              <span className="hidden text-[var(--text)] sm:inline">IDENTITY // {PROFILE.name}</span>
            </span>
            <span className="flex items-center gap-2 border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3 py-2 text-[var(--accent-bright)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1E6BFF] animate-led-pulse dark:bg-[#38BDF8]" />
              <span>{PROFILE.status}</span>
            </span>
          </div>

          {/* PHASE 1 & 2: Smoothly Feathered, Blended Portrait (bottom/top % resolve strictly to locked height) */}
          <div
            ref={portraitWrapRef}
            className="pointer-events-none absolute inset-0 z-10 flex items-end justify-center will-change-transform"
          >
            <div
              ref={flickerLayerRef}
              className={`absolute inset-x-0 bottom-[18%] top-0 flex items-end justify-center pt-14 [will-change:opacity] sm:bottom-0 sm:pt-10 ${
                bootPhase === 'loading'
                  ? 'opacity-0'
                  : bootPhase === 'flicker'
                    ? 'portrait-flicker-in'
                    : 'opacity-100'
              }`}
            >
              <div className="relative z-10 flex h-full w-full items-end justify-center [mask-image:linear-gradient(to_bottom,black_66%,transparent_98%)]">
                <img
                  ref={portraitImgRef}
                  src={portraitSrc}
                  alt="Rajat Mitra Portrait"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-auto max-h-[min(100%,800px)] w-[clamp(240px,68vw,560px)] max-w-[94vw] select-none object-contain object-bottom [mask-image:radial-gradient(ellipse_68%_72%_at_50%_42%,black_52%,transparent_96%)]"
                  style={{ filter: 'var(--portrait-filter)', opacity: 1 }}
                />
              </div>
            </div>
          </div>

          {/* PHASE 2: Handwritten Calligraphic Signature Directly Underneath the Face */}
          <div
            ref={sigWrapRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[13%] z-20 flex flex-col items-center px-6 will-change-transform sm:bottom-[10%] lg:bottom-[11%]"
            style={{ opacity: 0 }}
          >
          <div className="relative w-[clamp(200px,58vw,520px)] max-w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-12 -inset-y-8 rounded-full"
              style={{ background: 'var(--sig-backing)' }}
            />

            <svg
              viewBox="0 0 640 210"
              className="relative z-10 h-auto w-full overflow-visible"
              fill="none"
            >
              <defs>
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

              {/* Zero-filter layered vector bloom (outer halo + mid glow — replaces expensive SVG feGaussianBlur) */}
              <g style={{ opacity: 'var(--sig-glow-opacity)' }}>
                {SIGNATURE_STROKES.map((s) => (
                  <path
                    key={`h-${s.id}`}
                    data-sig-halo
                    d={s.d}
                    stroke="#1E6BFF"
                    strokeWidth={s.id === 'sig-underline' ? 14 : 18}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.16"
                  />
                ))}
                {SIGNATURE_STROKES.map((s) => (
                  <path
                    key={`g-${s.id}`}
                    data-sig-glow
                    d={s.d}
                    stroke="url(#sigGlowGrad)"
                    strokeWidth={s.id === 'sig-underline' ? 7.5 : 9.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity="0.38"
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
          <span className="border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.28em] text-[var(--text)] uppercase sm:text-[11px]">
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
          className="absolute bottom-5 right-4 z-40 inline-flex min-h-[44px] items-center border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3.5 py-2 font-mono text-[9px] tracking-[0.2em] text-[var(--text-muted)] uppercase transition-colors hover:border-[var(--accent-bright)] hover:text-[var(--text)] sm:bottom-7 sm:right-8 sm:min-h-0 sm:px-3 sm:py-1.5 lg:right-14"
        >
          SKIP ↓
        </button>
        </div>

        {/* Thin Scrubbed Bottom Progress Trace (stays pinned to true bottom edge of full-viewport backdrop) */}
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
    </section>
  );
};

export default IntroSequence;
