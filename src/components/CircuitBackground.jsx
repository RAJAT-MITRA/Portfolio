import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LEFT_NODES = [110, 260, 420, 610, 790, 920];
const RIGHT_NODES = [150, 310, 480, 660, 840];

/**
 * Scroll-routed PCB section divider with 45-degree chamfered traces and illuminated via pads.
 */
export const CircuitDivider = ({ label = 'BUS_LINK', index = '01', flip = false }) => {
  const wrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const traces = wrapRef.current.querySelectorAll('[data-trace-draw]');
      const pads = wrapRef.current.querySelectorAll('[data-pad-glow]');

      if (reduced) {
        gsap.set(traces, { strokeDashoffset: 0 });
        gsap.set(pads, { opacity: 1, scale: 1 });
        return;
      }

      traces.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 90%',
          end: 'top 42%',
          scrub: 0.6,
        },
      });

      tl.to(traces, {
        strokeDashoffset: 0,
        ease: 'none',
        stagger: 0.08,
      }).fromTo(
        pads,
        { opacity: 0.25, scale: 0.65, transformOrigin: 'center center' },
        { opacity: 1, scale: 1, ease: 'power2.out', stagger: 0.06 },
        0.15
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative z-10 w-full overflow-hidden py-4 select-none">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1E6BFF]" />
            {index} // {label}
          </span>
          <span className="hidden sm:inline text-[var(--accent-bright)]">SIG_ROUTED 45°</span>
        </div>

        <svg
          viewBox="0 0 1200 44"
          className={`h-11 w-full ${flip ? 'scale-x-[-1]' : ''}`}
          fill="none"
          aria-hidden="true"
        >
          {/* Base copper paths */}
          <path
            d="M0 22 H240 L262 8 H510 L532 22 H845 L867 36 H1050 L1072 22 H1200"
            stroke="rgba(30, 107, 255, 0.16)"
            strokeWidth="1.25"
          />
          <path
            d="M0 30 H210 L236 14 H490"
            stroke="rgba(30, 107, 255, 0.1)"
            strokeWidth="1"
          />
          <path
            d="M680 22 L700 10 H960 L982 22"
            stroke="rgba(30, 107, 255, 0.1)"
            strokeWidth="1"
          />

          {/* Active scroll-routed cobalt traces */}
          <path
            data-trace-draw
            d="M0 22 H240 L262 8 H510 L532 22 H845 L867 36 H1050 L1072 22 H1200"
            stroke="url(#dividerCobaltGrad)"
            strokeWidth="1.75"
            strokeLinecap="square"
          />
          <path
            data-trace-draw
            d="M0 30 H210 L236 14 H490"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path
            data-trace-draw
            d="M680 22 L700 10 H960 L982 22"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="1"
          />

          {/* Plated through-hole via pads */}
          {[
            { cx: 240, cy: 22 },
            { cx: 510, cy: 8 },
            { cx: 532, cy: 22 },
            { cx: 845, cy: 22 },
            { cx: 1050, cy: 36 },
            { cx: 1072, cy: 22 },
          ].map((pt, i) => (
            <g key={i} data-pad-glow>
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r="5"
                fill="var(--bg)"
                stroke="#1E6BFF"
                strokeWidth="1.4"
              />
              <circle cx={pt.cx} cy={pt.cy} r="1.9" fill="#38BDF8" />
            </g>
          ))}

          {/* SMD solder tick array */}
          <g stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1">
            {[590, 600, 610, 620, 630].map((x) => (
              <line key={x} x1={x} y1="18" x2={x} y2="26" />
            ))}
          </g>

          <defs>
            <linearGradient id="dividerCobaltGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0047AB" />
              <stop offset="45%" stopColor="#1E6BFF" />
              <stop offset="78%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1E6BFF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

/**
 * Global fixed obsidian backdrop + scroll-choreographed side-margin PCB traces.
 */
const CircuitBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scrollPaths = containerRef.current.querySelectorAll('[data-scroll-trace]');
      const viaNodes = containerRef.current.querySelectorAll('[data-scroll-via]');

      scrollPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: reduced ? 0 : len,
        });
      });

      if (reduced) {
        gsap.set(viaNodes, { opacity: 1, scale: 1 });
        return;
      }

      gsap.to(scrollPaths, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
        },
      });

      viaNodes.forEach((node, idx) => {
        const startPct = Math.min(82, idx * 8.5);
        gsap.fromTo(
          node,
          { opacity: 0.2, scale: 0.7, transformOrigin: 'center center' },
          {
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: document.documentElement,
              start: `${startPct}% top`,
              end: `${startPct + 6}% top`,
              scrub: 0.4,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--bg)] transition-colors duration-300"
    >
      {/* Subtle atmospheric cobalt pools (pure radial gradients — zero full-screen blur raster cost) */}
      <div
        className="absolute -top-[22%] right-[-10%] h-[88vh] w-[72vw]"
        style={{
          background:
            'radial-gradient(circle, rgba(30, 107, 255, 0.14) 0%, rgba(0, 71, 171, 0.06) 40%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-18%] left-[-12%] h-[78vh] w-[60vw]"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 71, 171, 0.16) 0%, rgba(56, 189, 248, 0.04) 44%, transparent 70%)',
        }}
      />

      {/* Architectural PCB micro grid & via-dot matrix */}
      <div className="pcb-micro-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_88%)]" />
      <div className="pcb-via-dots absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_82%)]" />

      {/* Left Margin Vertical PCB Bus */}
      <svg
        viewBox="0 0 88 1000"
        preserveAspectRatio="xMinYMid slice"
        className="absolute left-0 top-0 hidden h-full w-[72px] opacity-90 lg:block xl:w-[88px]"
        fill="none"
      >
        {/* Base dark copper traces */}
        <path
          d="M22 0 V110 L42 130 V260 L26 276 V420 L48 442 V610 L28 630 V790 L44 806 V920 L22 942 V1000"
          stroke="rgba(30, 107, 255, 0.22)"
          strokeWidth="1.4"
        />
        <path
          d="M12 0 V180 L28 196 V340 L16 352 V560 L32 576 V740 L14 758 V1000"
          stroke="rgba(30, 107, 255, 0.13)"
          strokeWidth="1.1"
        />
        <path d="M42 130 H72 L80 122" stroke="rgba(30, 107, 255, 0.16)" strokeWidth="1.1" />
        <path d="M48 442 H76" stroke="rgba(30, 107, 255, 0.16)" strokeWidth="1.1" />
        <path d="M44 806 H70 L78 814" stroke="rgba(30, 107, 255, 0.16)" strokeWidth="1.1" />

        {/* Scroll-routed glowing cobalt signal traces */}
        <path
          data-scroll-trace
          d="M22 0 V110 L42 130 V260 L26 276 V420 L48 442 V610 L28 630 V790 L44 806 V920 L22 942 V1000"
          stroke="url(#railGradLeft)"
          strokeWidth="1.85"
        />
        <path
          data-scroll-trace
          d="M12 0 V180 L28 196 V340 L16 352 V560 L32 576 V740 L14 758 V1000"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Via pads along main trace */}
        {LEFT_NODES.map((cy) => {
          const mappedCx =
            cy === 110
              ? 22
              : cy === 260
                ? 42
                : cy === 420
                  ? 26
                  : cy === 610
                    ? 48
                    : cy === 790
                      ? 28
                      : 44;
          return (
            <g key={cy} data-scroll-via>
              <circle
                cx={mappedCx}
                cy={cy}
                r="5.5"
                fill="var(--bg)"
                stroke="#1E6BFF"
                strokeWidth="1.4"
              />
              <circle cx={mappedCx} cy={cy} r="2" fill="#38BDF8" />
            </g>
          );
        })}

        <defs>
          <linearGradient id="railGradLeft" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="40%" stopColor="#1E6BFF" />
            <stop offset="85%" stopColor="#0047AB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Right Margin Vertical PCB Bus */}
      <svg
        viewBox="0 0 88 1000"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute right-0 top-0 hidden h-full w-[72px] opacity-90 lg:block xl:w-[88px]"
        fill="none"
      >
        <path
          d="M66 0 V150 L44 172 V310 L62 328 V480 L42 500 V660 L60 678 V840 L48 852 V1000"
          stroke="rgba(30, 107, 255, 0.22)"
          strokeWidth="1.4"
        />
        <path
          d="M76 0 V210 L60 226 V400 L74 414 V620 L56 638 V890 L72 906 V1000"
          stroke="rgba(30, 107, 255, 0.13)"
          strokeWidth="1.1"
        />
        <path d="M44 172 H18 L10 164" stroke="rgba(30, 107, 255, 0.16)" strokeWidth="1.1" />
        <path d="M42 500 H14" stroke="rgba(30, 107, 255, 0.16)" strokeWidth="1.1" />
        <path d="M48 852 H18" stroke="rgba(30, 107, 255, 0.16)" strokeWidth="1.1" />

        <path
          data-scroll-trace
          d="M66 0 V150 L44 172 V310 L62 328 V480 L42 500 V660 L60 678 V840 L48 852 V1000"
          stroke="url(#railGradRight)"
          strokeWidth="1.85"
        />
        <path
          data-scroll-trace
          d="M76 0 V210 L60 226 V400 L74 414 V620 L56 638 V890 L72 906 V1000"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {RIGHT_NODES.map((cy) => {
          const mappedCx =
            cy === 150
              ? 66
              : cy === 310
                ? 44
                : cy === 480
                  ? 62
                  : cy === 660
                    ? 42
                    : 60;
          return (
            <g key={cy} data-scroll-via>
              <circle
                cx={mappedCx}
                cy={cy}
                r="5.5"
                fill="var(--bg)"
                stroke="#1E6BFF"
                strokeWidth="1.4"
              />
              <circle cx={mappedCx} cy={cy} r="2" fill="#38BDF8" />
            </g>
          );
        })}

        <defs>
          <linearGradient id="railGradRight" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E6BFF" />
            <stop offset="35%" stopColor="#38BDF8" />
            <stop offset="75%" stopColor="#1E6BFF" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Ultra-slim edge trace for mobile/tablet viewports */}
      <svg
        viewBox="0 0 8 1000"
        preserveAspectRatio="none"
        className="absolute left-1 top-0 h-full w-2 opacity-60 lg:hidden"
        fill="none"
      >
        <path d="M4 0 V1000" stroke="rgba(30, 107, 255, 0.12)" strokeWidth="1" />
        <path data-scroll-trace d="M4 0 V1000" stroke="#1E6BFF" strokeWidth="1.2" />
      </svg>
    </div>
  );
};

export default CircuitBackground;
