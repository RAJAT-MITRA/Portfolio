import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Cpu, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Dedicated Hero 3D Stage.
 * Pass `videoSrc="/raspberry-spin.webm"` to switch seamlessly from the geometric
 * 3D chip placeholder to a scroll-controlled transparent Blender WebM render.
 */
const Chip3DStage = ({ videoSrc = null, stageRef }) => {
  const tiltRef = useRef(null);
  const explodeRef = useRef(null);
  const videoRef = useRef(null);
  const rectRef = useRef(null);
  const tiltStateRef = useRef({ tx: 56, tz: -34, cx: 56, cz: -34, raf: 0 });

  // Scroll-scrubbed WebM playback hook (active when videoSrc is provided)
  useEffect(() => {
    if (!videoSrc || !videoRef.current || !stageRef.current) return;
    const video = videoRef.current;

    const setupScrub = () => {
      if (!video.duration) return;
      const proxy = { t: 0 };
      const st = gsap.to(proxy, {
        t: Math.max(0, video.duration - 0.05),
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
        onUpdate: () => {
          if (Math.abs(video.currentTime - proxy.t) > 0.015) {
            video.currentTime = proxy.t;
          }
        },
      });
      return () => st.kill();
    };

    let cleanup;
    if (video.readyState >= 1) {
      cleanup = setupScrub();
    } else {
      const onMeta = () => {
        cleanup = setupScrub();
      };
      video.addEventListener('loadedmetadata', onMeta, { once: true });
      return () => {
        video.removeEventListener('loadedmetadata', onMeta);
        cleanup?.();
      };
    }
    return () => cleanup?.();
  }, [videoSrc, stageRef]);

  // Zero-rerender cursor-driven isometric tilt via direct rAF transform updates
  const scheduleTilt = () => {
    const s = tiltStateRef.current;
    if (s.raf) return;
    const step = () => {
      s.cx += (s.tx - s.cx) * 0.16;
      s.cz += (s.tz - s.cz) * 0.16;
      if (tiltRef.current) {
        tiltRef.current.style.transform = `rotateX(${s.cx.toFixed(2)}deg) rotateZ(${s.cz.toFixed(2)}deg)`;
      }
      if (Math.abs(s.tx - s.cx) > 0.05 || Math.abs(s.tz - s.cz) > 0.05) {
        s.raf = requestAnimationFrame(step);
      } else {
        s.cx = s.tx;
        s.cz = s.tz;
        if (tiltRef.current) {
          tiltRef.current.style.transform = `rotateX(${s.tx}deg) rotateZ(${s.tz}deg)`;
        }
        s.raf = 0;
      }
    };
    s.raf = requestAnimationFrame(step);
  };

  useEffect(() => {
    const s = tiltStateRef.current;
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, []);

  const handleEnter = (e) => {
    if (e.pointerType !== 'mouse') return;
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = rectRef.current || e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    tiltStateRef.current.tx = 56 - ny * 16;
    tiltStateRef.current.tz = -34 + nx * 24;
    scheduleTilt();
  };

  const handleLeave = () => {
    rectRef.current = null;
    tiltStateRef.current.tx = 56;
    tiltStateRef.current.tz = -34;
    scheduleTilt();
  };

      // Scroll-driven layer lift once pinned stage releases into main content
  useEffect(() => {
    if (videoSrc || !explodeRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const introStage = document.getElementById('intro-stage');
    if (!introStage) return;

    const ctx = gsap.context(() => {
      const layers = explodeRef.current.querySelectorAll('[data-chip-layer]');
      gsap.to(layers, {
        z: (i) => i * 24 + 14,
        ease: 'none',
        scrollTrigger: {
          trigger: introStage,
          start: 'top top',
          end: '+=250%',
          scrub: 0.8,
        },
      });
    }, explodeRef);

    return () => ctx.revert();
  }, [videoSrc]);

  return (
    <div
      ref={stageRef}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      data-cursor-label={videoSrc ? '3D' : 'CORE'}
      className="relative flex aspect-square w-full max-w-[clamp(196px,48vw,470px)] items-center justify-center corner-ticks border border-[var(--border-pcb)] bg-[var(--stage-bg)] transition-colors duration-300 [contain:layout_paint]"
    >
      {/* Corner fiducial telemetry */}
      <div className="pointer-events-none absolute inset-x-3 top-2.5 flex items-center justify-between gap-2 whitespace-nowrap font-mono text-[8px] tracking-[0.14em] text-[var(--text-muted)] uppercase sm:inset-x-4 sm:top-3 sm:text-[9px] sm:tracking-[0.2em]">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
          <span className="sm:hidden">{videoSrc ? 'WEBM' : 'RM-X76'}</span>
          <span className="hidden sm:inline">{videoSrc ? 'WEBM_RENDER // ACTIVE' : 'SOC_PREVIEW // RM-X76'}</span>
        </span>
        <span className="text-[var(--accent-bright)]">
          <span className="sm:hidden">64-BIT</span>
          <span className="hidden sm:inline">64-BIT // EDGE</span>
        </span>
      </div>

      {/* Bottom stage spec bar */}
      <div className="pointer-events-none absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 whitespace-nowrap font-mono text-[8px] tracking-[0.14em] text-[var(--text-muted)] uppercase sm:inset-x-4 sm:bottom-3 sm:text-[9px] sm:tracking-[0.18em]">
        <span>SLOT: WEBM_3D</span>
        <span className="text-[#1E6BFF]">READY</span>
      </div>

      {/* Faint crosshair reticles */}
      <div className="pointer-events-none absolute inset-5 border border-dashed border-[#1E6BFF]/14 sm:inset-6" />
      <div className="pointer-events-none absolute left-1/2 top-5 bottom-5 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#1E6BFF]/20 to-transparent sm:top-6 sm:bottom-6" />
      <div className="pointer-events-none absolute inset-x-5 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#1E6BFF]/20 to-transparent sm:inset-x-6" />

      {/* Center Cobalt Backlight (pure radial gradient — zero blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[86%] w-[86%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 107, 255, 0.34) 0%, rgba(0, 71, 171, 0.14) 42%, transparent 70%)',
        }}
      />

      {videoSrc ? (
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          className="relative z-10 h-[82%] w-[82%] object-contain drop-shadow-[0_24px_48px_rgba(30,107,255,0.35)]"
        />
      ) : (
        /* Animated Isometric 3D Geometric Chip Placeholder */
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          {/* Flat Orbital Telemetry Rings */}
          <svg
            viewBox="0 0 400 400"
            className="pointer-events-none absolute h-[88%] w-[88%] opacity-75"
            fill="none"
            aria-hidden="true"
          >
            <g className="origin-center animate-orbit-slow" style={{ transformOrigin: '200px 200px' }}>
              <circle
                cx="200"
                cy="200"
                r="168"
                stroke="rgba(30, 107, 255, 0.24)"
                strokeWidth="1"
                strokeDasharray="6 10"
              />
              <circle cx="200" cy="32" r="3" fill="#38BDF8" />
              <circle cx="368" cy="200" r="2.5" fill="#1E6BFF" />
            </g>
            <g className="origin-center animate-orbit-reverse" style={{ transformOrigin: '200px 200px' }}>
              <circle
                cx="200"
                cy="200"
                r="142"
                stroke="rgba(56, 189, 248, 0.18)"
                strokeWidth="1"
                strokeDasharray="48 16 4 16"
              />
              <path d="M58 200 L44 200 M342 200 L356 200" stroke="#38BDF8" strokeWidth="1.5" />
            </g>
            {/* Radial corner PCB fanout leads */}
            <g stroke="rgba(30, 107, 255, 0.28)" strokeWidth="1">
              <path d="M40 70 H92 L120 98" />
              <path d="M360 70 H308 L280 98" />
              <path d="M40 330 H92 L120 302" />
              <path d="M360 330 H308 L280 302" />
            </g>
            <g fill="#38BDF8">
              <circle cx="40" cy="70" r="2.5" />
              <circle cx="360" cy="70" r="2.5" />
              <circle cx="40" cy="330" r="2.5" />
              <circle cx="360" cy="330" r="2.5" />
            </g>
          </svg>

          {/* True CSS preserve-3d stacked silicon die assembly */}
          <div className="animate-chip-float relative z-10 flex scale-[0.76] items-center justify-center [perspective:1200px] sm:scale-100">
            <div
              ref={tiltRef}
              className="relative h-[154px] w-[154px] will-change-transform [transform-style:preserve-3d] sm:h-[208px] sm:w-[208px] lg:h-[224px] lg:w-[224px]"
              style={{
                transform: 'rotateX(56deg) rotateZ(-34deg)',
              }}
            >
              <div ref={explodeRef} className="relative h-full w-full [transform-style:preserve-3d]">
                {/* Layer 0: Base Substrate Shadow / Ground Pad */}
                <div
                  data-chip-layer
                  className="absolute inset-0 border border-[#1E6BFF]/30 bg-[#05060A]/90 shadow-[0_32px_65px_rgba(0,71,171,0.55)]"
                  style={{ transform: 'translateZ(-28px)' }}
                />

                {/* Layer 1: PCB Carrier Substrate with Pin Array */}
                <div
                  data-chip-layer
                  className="absolute inset-0 border border-[#1E6BFF]/55 bg-[#0C101A]"
                  style={{ transform: 'translateZ(0px)' }}
                >
                  {/* Pin header array around all 4 edges */}
                  <div className="absolute -top-2 inset-x-3 flex justify-between sm:-top-2.5 sm:inset-x-4">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={`pt-${idx}`} className="h-2 w-1 bg-[#1E6BFF]/80 shadow-[0_0_6px_rgba(30,107,255,0.65)] sm:h-2.5 sm:w-1.5" />
                    ))}
                  </div>
                  <div className="absolute -bottom-2 inset-x-3 flex justify-between sm:-bottom-2.5 sm:inset-x-4">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={`pb-${idx}`} className="h-2 w-1 bg-[#1E6BFF]/80 shadow-[0_0_6px_rgba(30,107,255,0.65)] sm:h-2.5 sm:w-1.5" />
                    ))}
                  </div>
                  <div className="absolute -left-2 inset-y-3 flex flex-col justify-between sm:-left-2.5 sm:inset-y-4">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={`pl-${idx}`} className="h-1 w-2 bg-[#38BDF8]/80 shadow-[0_0_6px_rgba(56,189,248,0.65)] sm:h-1.5 sm:w-2.5" />
                    ))}
                  </div>
                  <div className="absolute -right-2 inset-y-3 flex flex-col justify-between sm:-right-2.5 sm:inset-y-4">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={`pr-${idx}`} className="h-1 w-2 bg-[#38BDF8]/80 shadow-[0_0_6px_rgba(56,189,248,0.65)] sm:h-1.5 sm:w-2.5" />
                    ))}
                  </div>

                  {/* Inner routing traces SVG */}
                  <svg viewBox="0 0 220 220" className="h-full w-full" fill="none">
                    <rect x="14" y="14" width="192" height="192" stroke="rgba(30, 107, 255, 0.28)" strokeWidth="1" />
                    <path d="M14 55 H48 L66 73 H88" stroke="#1E6BFF" strokeWidth="1.2" />
                    <path d="M14 165 H48 L66 147 H88" stroke="#38BDF8" strokeWidth="1.2" />
                    <path d="M206 55 H172 L154 73 H132" stroke="#38BDF8" strokeWidth="1.2" />
                    <path d="M206 165 H172 L154 147 H132" stroke="#1E6BFF" strokeWidth="1.2" />
                    <path d="M55 14 V48 L73 66" stroke="#1E6BFF" strokeWidth="1" />
                    <path d="M165 14 V48 L147 66" stroke="#38BDF8" strokeWidth="1" />
                    <path d="M55 206 V172 L73 154" stroke="#38BDF8" strokeWidth="1" />
                    <path d="M165 206 V172 L147 154" stroke="#1E6BFF" strokeWidth="1" />
                    <circle cx="30" cy="30" r="4" fill="#05060A" stroke="#38BDF8" strokeWidth="1.2" />
                    <circle cx="190" cy="30" r="4" fill="#05060A" stroke="#1E6BFF" strokeWidth="1.2" />
                    <circle cx="30" cy="190" r="4" fill="#05060A" stroke="#1E6BFF" strokeWidth="1.2" />
                    <circle cx="190" cy="190" r="4" fill="#05060A" stroke="#38BDF8" strokeWidth="1.2" />
                  </svg>
                </div>

                {/* Layer 2: Interposer Cobalt Bus Ring */}
                <div
                  data-chip-layer
                  className="absolute inset-4 border border-[#38BDF8]/45 bg-[#0047AB]/22 sm:inset-6"
                  style={{ transform: 'translateZ(26px)' }}
                >
                  <div className="absolute inset-1.5 border border-dashed border-[#38BDF8]/35 sm:inset-2" />
                  <svg viewBox="0 0 160 160" className="h-full w-full" fill="none">
                    <path
                      d="M0 40 H35 L50 55 M160 40 H125 L110 55 M0 120 H35 L50 105 M160 120 H125 L110 105"
                      stroke="#38BDF8"
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                      className="animate-signal-dash"
                    />
                  </svg>
                </div>

                {/* Layer 3: Silicon Core Die (Heatspreader Lid) */}
                <div
                  data-chip-layer
                  className="absolute inset-7 flex flex-col items-center justify-center border border-[#38BDF8]/80 bg-gradient-to-br from-[#0F172A] via-[#091124] to-[#0047AB]/70 shadow-[0_0_32px_rgba(30,107,255,0.55),inset_0_1px_0_rgba(255,255,255,0.18)] sm:inset-11"
                  style={{ transform: 'translateZ(56px)' }}
                >
                  <div className="absolute inset-1 border border-[#1E6BFF]/40 sm:inset-1.5" />
                  <Cpu className="mb-1 h-4 w-4 text-[#38BDF8] sm:mb-1.5 sm:h-6 sm:w-6" />
                  <span className="whitespace-nowrap font-display text-sm font-extrabold tracking-[0.1em] text-[#F8FAFC] sm:text-xl sm:tracking-[0.14em]">
                    RM-76
                  </span>
                  <span className="mt-0.5 whitespace-nowrap font-mono text-[6.5px] tracking-[0.18em] text-[#38BDF8] uppercase sm:text-[8px] sm:tracking-[0.22em]">
                    AI // IOT // 3D
                  </span>
                </div>

                {/* Layer 4: Holographic Bounding Wireframe */}
                <div
                  data-chip-layer
                  className="pointer-events-none absolute inset-5 border border-[#38BDF8]/40 sm:inset-8"
                  style={{ transform: 'translateZ(84px)' }}
                >
                  <span className="absolute -left-[2px] -top-[2px] h-2 w-2 border-l-2 border-t-2 border-[#38BDF8]" />
                  <span className="absolute -right-[2px] -top-[2px] h-2 w-2 border-r-2 border-t-2 border-[#38BDF8]" />
                  <span className="absolute -bottom-[2px] -left-[2px] h-2 w-2 border-b-2 border-l-2 border-[#38BDF8]" />
                  <span className="absolute -bottom-[2px] -right-[2px] h-2 w-2 border-b-2 border-r-2 border-[#38BDF8]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Hero = ({ onNavigate }) => {
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  const handleCta = (e, href) => {
    e.preventDefault();
    onNavigate?.(href);
  };

  return (
    <section
      id="hero-main"
      ref={heroRef}
      className="relative z-10 flex h-full w-full flex-col justify-between pt-[76px] sm:pt-[84px]"
    >
      <div id="hero" className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-[var(--space-section-x)] py-[clamp(0.5rem,2.4vh,3rem)]">
        {/* Top Telemetry Bar */}
        <div
          data-hero-eyebrow
          className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-pcb)] pb-2 font-mono text-[9.5px] tracking-[0.2em] text-[var(--text-muted)] uppercase sm:mb-7 sm:pb-4 sm:text-[11px] sm:tracking-[0.22em]"
        >
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
            <span>00 // PORTFOLIO_V2.7</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">{PROFILE.coords}</span>
            <span className="text-[var(--accent-bright)]">{PROFILE.classOf}</span>
          </div>
        </div>

        {/* Main Hero Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typography Column */}
          <div className="min-w-0 lg:col-span-7">
            <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[var(--text)]">
              <span className="block overflow-hidden">
                <span
                  data-hero-line
                  className="block text-[clamp(2.25rem,8vw,6.25rem)]"
                >
                  RAJAT
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  data-hero-line
                  className="flex items-baseline gap-[clamp(0.5rem,1.2vw,1rem)] text-[clamp(2.25rem,8vw,6.25rem)]"
                >
                  <span>MITRA</span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-[clamp(0.45rem,1.4vw,1.05rem)] w-[clamp(0.45rem,1.4vw,1.05rem)] shrink-0 bg-[#1E6BFF] shadow-[0_0_24px_rgba(30,107,255,0.9)]"
                  />
                </span>
              </span>
            </h1>

            {/* Positioning sub-headline */}
            <p
              data-hero-meta
              className="mt-[clamp(0.75rem,2vh,1.75rem)] max-w-xl border-l-2 border-[#1E6BFF] pl-3.5 text-[clamp(0.84rem,1.35vw,1.25rem)] font-medium leading-snug text-[var(--text)]/90 sm:pl-5 sm:leading-relaxed"
            >
              {PROFILE.roleLine}
            </p>

            <p
              data-hero-meta
              className="mt-2 max-w-xl pl-3.5 font-mono text-[clamp(0.64rem,0.9vw,0.8rem)] leading-relaxed tracking-[0.02em] text-[var(--text-muted)] sm:mt-3 sm:pl-5 sm:tracking-[0.04em]"
            >
              B.Tech AI/ML major, team leader &amp; IoT developer at {PROFILE.institution} — building emergency traffic systems, bio-inspired robotics, and real-time 3D worlds in Blender and Unreal Engine. Driven to unite hardware, ML, documentation, and teamwork.
            </p>

            {/* Primary CTA Buttons */}
            <div data-hero-meta className="mt-4 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-3">
              <a
                href="#projects"
                onClick={(e) => handleCta(e, '#projects')}
                data-cursor-label="GO"
                className="group relative inline-flex min-h-[44px] items-center gap-2 overflow-hidden border border-[#1E6BFF] bg-[#1E6BFF] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#F8FAFC] uppercase transition-all duration-300 hover:border-[#38BDF8] hover:shadow-[0_0_32px_rgba(30,107,255,0.55)] sm:min-h-0 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[0.16em]"
              >
                <span>EXPLORE BUILDS</span>
                <ArrowDownRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleCta(e, '#contact')}
                data-cursor-label="PING"
                className="group inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text)] uppercase transition-all duration-300 hover:border-[var(--accent-bright)] hover:bg-[#1E6BFF]/10 sm:min-h-0 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[0.16em]"
              >
                <span>LET&apos;S BUILD</span>
                <ArrowUpRight
                  size={14}
                  className="text-[var(--accent-bright)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="/assets/Rajat-Mitra-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="CV"
                className="group inline-flex min-h-[44px] items-center gap-2 border border-[#1E6BFF]/55 bg-[#1E6BFF]/10 px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text)] uppercase transition-all duration-300 hover:border-[var(--accent-bright)] hover:bg-[#1E6BFF]/18 hover:shadow-[0_0_24px_rgba(30,107,255,0.3)] sm:min-h-0 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-[11px] sm:tracking-[0.16em]"
              >
                <FileText
                  size={14}
                  className="text-[var(--accent-bright)] transition-transform duration-300 group-hover:-translate-y-0.5"
                />
                <span>OPEN CV</span>
                <ArrowUpRight
                  size={13}
                  className="text-[var(--accent-bright)] opacity-75 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* Right Dedicated 3D WebM-ready Stage */}
          <div className="flex min-w-0 justify-center lg:col-span-5 lg:justify-end">
            {/* To enable the existing scroll-controlled WebM render, pass videoSrc="/raspberry-spin.webm" */}
            <Chip3DStage stageRef={stageRef} videoSrc={null} />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator with Animated Circuit Pulse */}
      <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between px-4 pb-3 sm:px-8 sm:pb-8 lg:px-14">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative h-9 w-[2px] overflow-hidden bg-[#1E6BFF]/20 sm:h-14">
            <span className="animate-scroll-drop absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-transparent via-[#38BDF8] to-[#1E6BFF]" />
          </div>
          <div className="font-mono text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
            <div className="text-[var(--text)]">SCROLL TO ROUTE</div>
            <div className="mt-0.5 text-[var(--accent-bright)]">CHAPTER 01 — 06</div>
          </div>
        </div>

        <div className="hidden items-center gap-6 font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase sm:flex">
          <span>
            <strong className="font-semibold text-[var(--text)]">10</strong> BUILDS
          </span>
          <span className="h-3 w-px bg-[var(--border-pcb)]" />
          <span>
            <strong className="font-semibold text-[var(--text)]">12</strong> CORE NODES
          </span>
          <span className="h-3 w-px bg-[var(--border-pcb)]" />
          <span className="text-[var(--accent-bright)]">DESIGN REG.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
