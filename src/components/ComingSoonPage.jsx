import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, Clock, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Dedicated full-viewport Coming Soon view rendered when a project's GitHub
 * repository or YouTube showcase link is not yet published.
 * Uses a body portal at z-[140] (above modals/header, below CustomCursor z-[99999])
 * and coordinates with hash/history state in Projects.jsx so Vercel never 404s.
 */
const ComingSoonPage = ({ info, onReturn }) => {
  useEffect(() => {
    if (!info) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onReturn();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [info, onReturn]);

  if (!info || typeof document === 'undefined') return null;

  const resourceUpper = (info.resourceType || 'RESOURCE').toUpperCase();
  const titleUpper = (info.title || 'UNTITLED BUILD').toUpperCase();

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-heading"
      data-lenis-prevent
      data-coming-soon-page
      className="fixed inset-0 z-[140] flex min-h-screen w-full flex-col overflow-x-hidden overflow-y-auto bg-[var(--bg)] text-[var(--text)] transition-colors duration-300 supports-[min-height:100svh]:min-h-[100svh]"
    >
      {/* Subtle PCB Grid & Via Dot Background */}
      <div aria-hidden="true" className="pcb-micro-grid pointer-events-none fixed inset-0 opacity-85" />
      <div aria-hidden="true" className="pcb-via-dots pointer-events-none fixed inset-0 opacity-50" />

      {/* Atmospheric Cobalt Glow (pure radial gradient — zero blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-70 dark:opacity-90"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(30, 107, 255, 0.22) 0%, rgba(0, 71, 171, 0.08) 44%, transparent 72%)',
        }}
      />

      {/* Minimal Architectural Corner PCB Traces */}
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full opacity-35 dark:opacity-45"
        fill="none"
      >
        <path d="M0 110 H140 L185 155 H270" stroke="var(--accent)" strokeWidth="1.2" />
        <circle cx="270" cy="155" r="4" fill="var(--bg)" stroke="var(--accent-bright)" strokeWidth="1.5" />
        <path d="M1200 120 H1060 L1015 165 H930" stroke="var(--accent)" strokeWidth="1.2" />
        <circle cx="930" cy="165" r="4" fill="var(--bg)" stroke="var(--accent-bright)" strokeWidth="1.5" />
        <path d="M0 600 H180 L230 550 H320" stroke="var(--accent-bright)" strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="320" cy="550" r="3.5" fill="var(--accent-bright)" />
        <path d="M1200 590 H1020 L970 540 H880" stroke="var(--accent-bright)" strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="880" cy="540" r="3.5" fill="var(--accent-bright)" />
      </svg>

      {/* Top Chrome Strip */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] shrink-0 items-center justify-between gap-3 px-4 py-5 sm:px-8 lg:px-14">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center border border-[var(--border-pcb-strong)]/60 bg-[var(--surface)] font-display text-sm font-extrabold text-[var(--text)]">
            {PROFILE.monogram}
            <span className="absolute -right-[2px] -top-[2px] h-1.5 w-1.5 bg-[#1E6BFF] dark:bg-[#38BDF8]" />
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase sm:inline">
            {info.code || 'PRJ'} // {info.categoryLabel || 'ENGINEERED SYSTEM'}
          </span>
        </div>

        <span className="inline-flex items-center gap-2 border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[var(--accent-bright)] uppercase">
          <Clock size={12} className="shrink-0" />
          <span>RELEASE QUEUED</span>
        </span>
      </header>

      {/* Centered Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-10 text-center sm:px-8">
        <div className="corner-ticks w-full border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-5 py-10 shadow-[0_28px_80px_-24px_rgba(0,71,171,0.32)] sm:px-12 sm:py-14">
          {/* Status Badge */}
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 border border-[#1E6BFF]/45 bg-[#1E6BFF]/10 px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] text-[var(--accent-bright)] uppercase sm:text-[11px]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1E6BFF] dark:bg-[#38BDF8]" />
            </span>
            <span>SYS.STATUS // DEPLOYMENT_PENDING</span>
          </div>

          {/* Oversized Fluid Display Heading */}
          <h1
            id="coming-soon-heading"
            className="mt-7 break-words font-display text-[clamp(2rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-[var(--text)]"
          >
            COMING <span className="text-[#1E6BFF]">SOON</span>
          </h1>

          {/* Dynamic Module Context Chip */}
          <div className="mx-auto mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-2 border border-[var(--border-pcb)] bg-[var(--bg)] px-4 py-2.5 font-mono text-[10.5px] tracking-[0.14em] uppercase sm:text-xs">
            <Terminal size={13} className="shrink-0 text-[#1E6BFF]" />
            <span className="break-words text-[var(--text)]">
              MODULE: <strong className="font-semibold text-[var(--accent-bright)]">{titleUpper}</strong>
            </span>
            <span className="text-[#1E6BFF]">//</span>
            <span className="break-words text-[var(--text-muted)]">{resourceUpper}</span>
          </div>

          {/* Grounded Technical Message */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
            Source files, documentation, or media showcase for this build are currently being packaged for public release.
          </p>

          {/* Indeterminate Cobalt Compile / Progress Bar */}
          <div className="mx-auto mt-8 w-full max-w-md">
            <div className="mb-2 flex items-center justify-between font-mono text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              <span>PACKAGING BUILD</span>
              <span className="text-[var(--accent-bright)]">STANDBY</span>
            </div>
            <div className="relative h-[3px] w-full overflow-hidden bg-[#1E6BFF]/20">
              <div className="animate-compile-pulse h-full w-2/5 bg-gradient-to-r from-[#0047AB] via-[#1E6BFF] to-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.65)] will-change-transform" />
            </div>
          </div>

          {/* Primary Return CTA */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4">
            <button
              type="button"
              onClick={onReturn}
              data-cursor-label="BACK"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#1E6BFF] bg-[#1E6BFF] px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase transition-all duration-300 hover:border-[#38BDF8] hover:shadow-[0_0_32px_rgba(30,107,255,0.52)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] sm:w-auto sm:min-h-[44px]"
            >
              <ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-1" />
              <span>RETURN TO PORTFOLIO</span>
            </button>

            <span className="font-mono text-[9.5px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
              PRESS [ESC] OR BROWSER BACK
            </span>
          </div>
        </div>
      </main>

      {/* Bottom Telemetry Bar */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] shrink-0 flex-col items-center justify-between gap-2 px-4 py-5 text-center font-mono text-[9.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase sm:flex-row sm:px-8 sm:text-left lg:px-14">
        <span>
          {PROFILE.name} // {info.categoryLabel || 'PORTFOLIO'}
        </span>
        <span className="text-[var(--accent-bright)]">
          {PROFILE.status}
        </span>
      </footer>
    </div>,
    document.body
  );
};

export default ComingSoonPage;
