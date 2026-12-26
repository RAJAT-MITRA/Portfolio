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
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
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
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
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
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative z-10 w-full overflow-hidden pt-20 sm:pt-28 lg:pt-36"
    >
      {/* Massive atmospheric cobalt floor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] opacity-40 blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(30, 107, 255, 0.45) 0%, rgba(0, 71, 171, 0.18) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <div className="mb-6 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#38BDF8] uppercase">
          <span className="flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
            04 // INITIATE_COMMS
          </span>
          <span className="hidden sm:inline text-[#94A3B8]">
            AVAILABLE FOR COLLAB &amp; INTERNSHIPS
          </span>
        </div>

        {/* Full-Width Oversized Typographic CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-[#1E6BFF]/22 pb-14 lg:flex-row lg:items-end lg:gap-8 lg:pb-20">
          <h2 className="min-w-0 flex-1 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#F8FAFC]">
            <span className="block overflow-hidden">
              <span
                data-contact-line
                className="block text-[clamp(2.2rem,6.4vw,5.8rem)]"
              >
                LET&apos;S BUILD
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                data-contact-line
                className="block text-[clamp(2.2rem,6.4vw,5.8rem)] text-[#1E6BFF]"
              >
                SOMETHING<span className="text-[#38BDF8]">.</span>
              </span>
            </span>
          </h2>

          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor-label="MAIL"
            className="group relative flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full border border-[#1E6BFF]/60 bg-[#0C101A]/90 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#F8FAFC] uppercase transition-all duration-500 hover:scale-105 hover:border-[#38BDF8] hover:bg-[#1E6BFF] hover:shadow-[0_0_50px_rgba(30,107,255,0.65)] sm:h-40 sm:w-40"
          >
            <ArrowUpRight
              size={26}
              className="mb-2 text-[#38BDF8] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F8FAFC]"
            />
            <span>SEND</span>
            <span>SIGNAL</span>
          </a>
        </div>

        {/* Direct Links Bar */}
        <div
          data-contact-links
          className="grid grid-cols-1 gap-px border-x border-b border-[#1E6BFF]/20 bg-[#1E6BFF]/20 md:grid-cols-3"
        >
          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            data-contact-card
            data-cursor-label="OPEN"
            className="group flex items-center justify-between bg-[#080B13] p-6 transition-colors duration-300 hover:bg-[#0C101A] sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border border-[#1E6BFF]/30 bg-[#05060A] text-[#38BDF8] transition-all group-hover:border-[#38BDF8] group-hover:bg-[#1E6BFF]/15">
                <Github size={20} />
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#94A3B8] uppercase">
                  GITHUB
                </div>
                <div className="mt-1 font-display text-base font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
                  {PROFILE.githubLabel}
                </div>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-[#94A3B8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38BDF8]"
            />
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            data-contact-card
            data-cursor-label="OPEN"
            className="group flex items-center justify-between bg-[#080B13] p-6 transition-colors duration-300 hover:bg-[#0C101A] sm:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center border border-[#1E6BFF]/30 bg-[#05060A] text-[#38BDF8] transition-all group-hover:border-[#38BDF8] group-hover:bg-[#1E6BFF]/15">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#94A3B8] uppercase">
                  LINKEDIN
                </div>
                <div className="mt-1 font-display text-base font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
                  {PROFILE.linkedinLabel}
                </div>
              </div>
            </div>
            <ArrowUpRight
              size={18}
              className="text-[#94A3B8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38BDF8]"
            />
          </a>

          {/* Email + One-Click Copy */}
          <div
            data-contact-card
            className="group flex items-center justify-between gap-3 bg-[#080B13] p-6 transition-colors duration-300 hover:bg-[#0C101A] sm:p-8"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor-label="MAIL"
              className="flex min-w-0 items-center gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#1E6BFF]/30 bg-[#05060A] text-[#38BDF8] transition-all group-hover:border-[#38BDF8] group-hover:bg-[#1E6BFF]/15">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#94A3B8] uppercase">
                  EMAIL
                </div>
                <div className="mt-1 truncate font-display text-sm font-bold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8] sm:text-base">
                  {PROFILE.email}
                </div>
              </div>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              data-cursor-label={copied ? 'DONE' : 'COPY'}
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#1E6BFF]/30 bg-[#05060A] text-[#94A3B8] transition-all hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              {copied ? <Check size={15} className="text-[#38BDF8]" /> : <Copy size={15} />}
            </button>
          </div>
        </div>

        {/* Bottom Legal & Telemetry Strip */}
        <div className="flex flex-col items-start justify-between gap-4 py-8 font-mono text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span className="border border-[#1E6BFF]/35 bg-[#0C101A] px-2.5 py-1 font-display text-xs font-extrabold text-[#F8FAFC]">
              {PROFILE.monogram}
            </span>
            <span>© 2026 {PROFILE.name}</span>
            <span className="hidden text-[#1E6BFF] sm:inline">//</span>
            <span>
              KALYANI, IN {istTime && `· ${istTime}`}
            </span>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            data-cursor-label="TOP"
            className="group inline-flex items-center gap-2 border border-[#1E6BFF]/25 bg-[#0C101A] px-4 py-2 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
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
