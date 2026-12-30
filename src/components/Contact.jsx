import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const Contact = ({ onScrollTop }) => {
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    let intervalId = null;
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('UTC+05:30');
      }
    };
    const startClock = () => {
      if (intervalId) return;
      updateClock();
      intervalId = setInterval(updateClock, 1000);
    };
    const stopClock = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };
    const onVisibility = () => {
      if (document.hidden) stopClock();
      else startClock();
    };

    if (!document.hidden) startClock();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopClock();
      document.removeEventListener('visibilitychange', onVisibility);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-line]', {
        yPercent: 108,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('[data-contact-card]', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-contact-links]',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-10 w-full overflow-hidden pt-[var(--space-section-y)]"
    >
      {/* Subtle atmospheric cobalt floor glow (pure radial gradient — zero blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[520px] opacity-40 dark:opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(30, 107, 255, 0.28) 0%, rgba(0, 71, 171, 0.1) 42%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-[var(--space-section-x)]">
        <div className="mb-6 flex items-center justify-center font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase md:justify-between">
          <span className="flex items-center justify-center gap-3 md:justify-start">
            <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
            <span>06 // INITIATE_COMMS</span>
            <span aria-hidden="true" className="inline-block h-px w-8 bg-[#1E6BFF] md:hidden" />
          </span>
          <span className="hidden md:inline text-[var(--text-muted)]">
            AVAILABLE FOR COLLAB &amp; INTERNSHIPS
          </span>
        </div>

        {/* Full-Width Oversized Typographic CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-[var(--border-pcb)] pb-14 lg:flex-row lg:items-end lg:gap-8 lg:pb-20">
          <h2 className="w-full min-w-0 flex-1 text-center font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[var(--text)] md:text-left">
            <span className="block overflow-hidden">
              <span
                data-contact-line
                className="block text-[clamp(1.48rem,7vw,2.2rem)] sm:text-[clamp(2.2rem,6.4vw,5.8rem)]"
              >
                LET&apos;S BUILD
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-contact-line
                className="block text-[clamp(1.48rem,7vw,2.2rem)] text-[#1E6BFF] sm:text-[clamp(2.2rem,6.4vw,5.8rem)]"
              >
                SOMETHING<span className="text-[var(--accent-bright)]">.</span>
              </span>
            </span>
          </h2>

          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor-label="MAIL"
            className="group relative flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full border border-[#1E6BFF]/60 bg-[var(--surface-glass)] font-mono text-[10px] font-semibold tracking-[0.2em] text-[var(--text)] uppercase transition-all duration-500 hover:scale-105 hover:border-[#38BDF8] hover:bg-[#1E6BFF] hover:text-[#F8FAFC] hover:shadow-[0_0_50px_rgba(30,107,255,0.55)] sm:h-40 sm:w-40"
          >
            <ArrowUpRight
              size={26}
              className="mb-2 text-[var(--accent-bright)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F8FAFC]"
            />
            <span>SEND</span>
            <span>SIGNAL</span>
          </a>
        </div>

        {/* Direct Links Bar */}
        <div
          data-contact-links
          className="grid grid-cols-1 gap-px border-x border-b border-[var(--border-pcb)] bg-[var(--border-pcb)] md:grid-cols-3"
        >
          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            data-contact-card
            data-cursor-label="OPEN"
            className="group flex min-w-0 items-center justify-between gap-3 bg-[var(--bg-soft)] p-4 transition-colors duration-300 hover:bg-[var(--surface)] sm:p-8"
          >
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--accent-bright)] transition-all group-hover:border-[#1E6BFF] group-hover:bg-[#1E6BFF]/10 sm:h-12 sm:w-12">
                <Github size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                  GITHUB
                </div>
                <div className="mt-1 truncate font-display text-sm font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent-bright)] sm:text-base">
                  {PROFILE.githubLabel}
                </div>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-bright)]"
            />
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            data-contact-card
            data-cursor-label="OPEN"
            className="group flex min-w-0 items-center justify-between gap-3 bg-[var(--bg-soft)] p-4 transition-colors duration-300 hover:bg-[var(--surface)] sm:p-8"
          >
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--accent-bright)] transition-all group-hover:border-[#1E6BFF] group-hover:bg-[#1E6BFF]/10 sm:h-12 sm:w-12">
                <Linkedin size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                  LINKEDIN
                </div>
                <div className="mt-1 truncate font-display text-sm font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent-bright)] sm:text-base">
                  {PROFILE.linkedinLabel}
                </div>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="shrink-0 text-[var(--text-muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-bright)]"
            />
          </a>

          {/* Email + One-Click Copy */}
          <div
            data-contact-card
            className="group flex min-w-0 items-center justify-between gap-3 bg-[var(--bg-soft)] p-4 transition-colors duration-300 hover:bg-[var(--surface)] sm:p-8"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor-label="MAIL"
              className="flex min-w-0 items-center gap-3.5 sm:gap-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--accent-bright)] transition-all group-hover:border-[#1E6BFF] group-hover:bg-[#1E6BFF]/10 sm:h-12 sm:w-12">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                  EMAIL
                </div>
                <div className="mt-1 truncate font-display text-sm font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent-bright)] sm:text-base">
                  {PROFILE.email}
                </div>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              data-cursor-label={copied ? 'DONE' : 'COPY'}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text-muted)] transition-all hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
            >
              {copied ? <Check size={15} className="text-[var(--accent-bright)]" /> : <Copy size={15} />}
            </button>
          </div>
        </div>

        {/* Bottom Legal & Telemetry Strip */}
        <div className="flex flex-col items-stretch justify-between gap-5 py-7 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase sm:flex-row sm:items-center sm:gap-4 sm:py-8 sm:tracking-[0.18em]">
          <div className="flex min-w-0 flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="shrink-0 border border-[var(--border-pcb)] bg-[var(--surface)] px-2.5 py-1 font-display text-xs font-extrabold text-[var(--text)]">
                {PROFILE.monogram}
              </span>
              <span className="whitespace-nowrap">© 2026 {PROFILE.name}</span>
            </div>
            <span className="hidden text-[#1E6BFF] sm:inline">//</span>
            <span className="flex items-center gap-2 text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E6BFF] dark:bg-[#38BDF8]" />
              <span className="whitespace-nowrap">
                KALYANI, IN {istTime && `· ${istTime}`}
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            data-cursor-label="TOP"
            className="group inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 border border-[var(--border-pcb)] bg-[var(--surface)] px-4 py-2.5 text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:min-h-0 sm:w-auto sm:py-2"
          >
            <span>BACK TO TOP</span>
            <ArrowUp
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
