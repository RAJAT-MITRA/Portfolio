import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Box,
  Braces,
  BrainCircuit,
  CircuitBoard,
  Cpu,
  Gamepad2,
  Microchip,
  Radio,
  Ruler,
  ScanEye,
  Terminal,
  Wifi,
} from 'lucide-react';
import { SKILLS_HARDWARE, SKILLS_SOFTWARE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Terminal,
  Braces,
  Cpu,
  BrainCircuit,
  ScanEye,
  Gamepad2,
  CircuitBoard,
  Microchip,
  Radio,
  Wifi,
  Box,
  Ruler,
};

const SkillNode = ({ skill }) => {
  const Icon = ICON_MAP[skill.icon] || Cpu;
  const nodeRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);
  const posRef = useRef({ x: 0, y: 0 });

  const handlePointerEnter = (e) => {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handlePointerMove = (e) => {
    const rect = rectRef.current || e.currentTarget.getBoundingClientRect();
    posRef.current.x = e.clientX - rect.left;
    posRef.current.y = e.clientY - rect.top;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        const el = nodeRef.current;
        if (!el) return;
        el.style.setProperty('--mx', `${posRef.current.x}px`);
        el.style.setProperty('--my', `${posRef.current.y}px`);
      });
    }
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
  };

  return (
    <div
      ref={nodeRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-skill-node
      data-cursor-label="NODE"
      className="group relative overflow-hidden border border-[var(--border-pcb)] bg-[var(--surface-glass)] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-pcb-strong)] hover:shadow-[0_0_28px_rgba(30,107,255,0.24)] sm:p-5"
      style={{ '--mx': '50%', '--my': '50%' }}
    >
      {/* Dynamic cursor-tracked cobalt glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(220px circle at var(--mx) var(--my), rgba(56, 189, 248, 0.16), rgba(30, 107, 255, 0.08) 40%, transparent 72%)',
        }}
      />

      {/* Micro PCB pin ticks on top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-0 flex gap-1.5 opacity-45 transition-opacity group-hover:opacity-100"
      >
        <span className="h-1 w-0.5 bg-[#1E6BFF] dark:group-hover:bg-[#38BDF8]" />
        <span className="h-1 w-0.5 bg-[#1E6BFF] dark:group-hover:bg-[#38BDF8]" />
        <span className="h-1 w-0.5 bg-[#1E6BFF] dark:group-hover:bg-[#38BDF8]" />
      </div>

      {/* Top metadata row */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] uppercase">
        <span className="text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-bright)]">
          {skill.pin}
        </span>
        <span className="flex items-center gap-1.5 text-[#1E6BFF] transition-colors group-hover:text-[var(--accent-bright)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1E6BFF] transition-all duration-300 group-hover:shadow-[0_0_8px_#38BDF8] dark:group-hover:bg-[#38BDF8]" />
          {skill.bus}
        </span>
      </div>

      {/* Main Node Content */}
      <div className="relative z-10 mt-4 flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[#1E6BFF] transition-all duration-300 group-hover:border-[var(--accent-bright)] group-hover:text-[var(--accent-bright)] group-hover:shadow-[0_0_16px_rgba(30,107,255,0.28)]">
          <Icon size={20} strokeWidth={1.7} />
        </div>
        <div className="min-w-0">
          <h4 className="truncate font-display text-base font-bold uppercase tracking-tight text-[var(--text)] sm:text-lg">
            {skill.name}
          </h4>
          <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)]">
            {skill.role}
          </p>
        </div>
      </div>

      {/* Bottom animated trace line */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-[#0047AB] via-[#1E6BFF] to-[#38BDF8] transition-all duration-500 ease-out group-hover:w-full"
      />
    </div>
  );
};

const SkillsMatrix = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-skills-header]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-skill-node]',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: { amount: 0.35, from: 'start' },
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-10 w-full py-[var(--space-section-y)]"
    >
      <div className="mx-auto max-w-[1440px] px-[var(--space-section-x)]">
        {/* Chapter Header */}
        <div className="flex flex-col items-center justify-between gap-6 text-center md:items-start md:text-left lg:flex-row lg:items-end">
          <div data-skills-header>
            <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase md:justify-start">
              <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
              <span>02 // TECH_MATRIX</span>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-[#1E6BFF] md:hidden" />
            </div>
            <h2 className="font-display text-[clamp(1.58rem,7.6vw,2.35rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--text)] sm:text-[clamp(2.05rem,6vw,5.1rem)]">
              STACK &amp;
              <br />
              <span className="text-[#1E6BFF]">HARDWARE</span>
            </h2>
          </div>

          <p
            data-skills-header
            className="mx-auto max-w-md font-mono text-xs leading-relaxed tracking-[0.06em] text-[var(--text-muted)] md:mx-0 md:border-l md:border-[#1E6BFF]/40 md:pl-4"
          >
            Symmetrical dual-domain architecture spanning software/AI systems and physical hardware/CAD. Hover any IC node to inspect active bus illumination.
          </p>
        </div>

        {/* Dual-Column Matrix */}
        <div
          data-skills-grid
          className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Panel: Software & AI (06 nodes) */}
          <div className="lg:col-span-6">
            <div className="mb-5 flex flex-col items-center justify-center gap-2 border-b border-[var(--border-pcb)] pb-3 text-center md:flex-row md:flex-wrap md:items-center md:justify-between md:text-left">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="h-2.5 w-2.5 shrink-0 bg-[#1E6BFF] shadow-[0_0_12px_rgba(30,107,255,0.75)]" />
                <h3 className="font-display text-base font-bold uppercase tracking-tight text-[var(--text)] sm:text-2xl">
                  Software &amp; AI
                </h3>
              </div>
              <span className="shrink-0 font-mono text-[9.5px] tracking-[0.16em] text-[var(--accent-bright)] uppercase sm:text-[10px] sm:tracking-[0.18em]">
                BUS_A // {String(SKILLS_SOFTWARE.length).padStart(2, '0')} NODES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {SKILLS_SOFTWARE.map((skill) => (
                <SkillNode key={skill.pin} skill={skill} />
              ))}
            </div>
          </div>

          {/* Right Panel: Hardware & 3D (06 nodes) */}
          <div className="lg:col-span-6">
            <div className="mb-5 flex flex-col items-center justify-center gap-2 border-b border-[var(--border-pcb)] pb-3 text-center md:flex-row md:flex-wrap md:items-center md:justify-between md:text-left">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="h-2.5 w-2.5 shrink-0 border border-[#1E6BFF] bg-[#1E6BFF]/25 shadow-[0_0_12px_rgba(56,189,248,0.6)] dark:border-[#38BDF8] dark:bg-[#38BDF8]/30" />
                <h3 className="font-display text-base font-bold uppercase tracking-tight text-[var(--text)] sm:text-2xl">
                  Hardware &amp; 3D
                </h3>
              </div>
              <span className="shrink-0 font-mono text-[9.5px] tracking-[0.16em] text-[var(--accent-bright)] uppercase sm:text-[10px] sm:tracking-[0.18em]">
                BUS_B // {String(SKILLS_HARDWARE.length).padStart(2, '0')} NODES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {SKILLS_HARDWARE.map((skill) => (
                <SkillNode key={skill.pin} skill={skill} />
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Inter-bus Telemetry Bridge */}
        <div className="mt-6 flex items-center justify-between border border-dashed border-[var(--border-pcb)] bg-[var(--surface-glass)] px-5 py-4 font-mono text-[10px] tracking-[0.18em] uppercase">
          <span className="text-[var(--text-muted)]">
            BRIDGE: <span className="text-[var(--text)]">AI_ENGINE</span>
          </span>
          <div className="mx-4 flex flex-1 items-center gap-1">
            <span className="h-px flex-1 bg-gradient-to-r from-[#1E6BFF] to-[#38BDF8]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#1E6BFF] dark:bg-[#38BDF8]" />
            <span className="h-px flex-1 bg-gradient-to-r from-[#38BDF8] to-[#1E6BFF]" />
          </div>
          <span className="text-[var(--accent-bright)]">EDGE_ACTUATION</span>
        </div>
      </div>
    </section>
  );
};

export default SkillsMatrix;
