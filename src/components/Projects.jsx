import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Play, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import ProjectVisuals from './ProjectVisuals';

gsap.registerPlugin(ScrollTrigger);

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[var(--modal-backdrop)] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden corner-ticks border border-[var(--border-pcb-strong)] bg-[var(--surface)] shadow-[0_0_60px_rgba(0,71,171,0.3)] supports-[max-height:90dvh]:max-h-[90dvh] [contain:layout_paint]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="z-20 flex shrink-0 items-center justify-between border-b border-[var(--border-pcb)] bg-[var(--surface)] px-6 py-4">
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-[var(--accent-bright)] uppercase">
            <span>{project.code}</span>
            <span className="text-[#1E6BFF]">//</span>
            <span className="text-[var(--text-muted)]">{project.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Content Wrapper (isolated from Lenis) */}
        <div
          data-lenis-prevent
          data-modal-scroll
          className="modal-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          {/* Visual Stage */}
          <div className="group aspect-[16/8.2] w-full border-b border-[var(--border-pcb)] bg-[#070A12]">
            <ProjectVisuals project={project} />
          </div>

          {/* Content */}
          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3
                  id="project-modal-title"
                  className="break-words font-display text-[clamp(1.18rem,5.4vw,1.8rem)] font-extrabold uppercase tracking-[-0.03em] text-[var(--text)] sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs tracking-[0.14em] text-[var(--accent-bright)] uppercase">
                  {project.subtitle}
                </p>
              </div>
              <span className="border border-[var(--border-pcb)] bg-[var(--bg)] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                {project.year}
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <div className="mb-2 font-mono text-[10px] tracking-[0.2em] text-[#1E6BFF] uppercase">
                  OVERVIEW
                </div>
                <p className="text-sm leading-relaxed text-[var(--text)]/90 sm:text-[15px]">
                  {project.summary}
                </p>
              </div>
              <div>
                <div className="mb-2 font-mono text-[10px] tracking-[0.2em] text-[#1E6BFF] uppercase">
                  SYSTEM ARCHITECTURE
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {project.architecture}
                </p>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="mt-7 grid grid-cols-1 gap-px border border-[var(--border-pcb)] bg-[var(--border-pcb)] sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="bg-[var(--bg)] px-4 py-3.5">
                  <div className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-muted)] uppercase">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold tracking-wide text-[var(--text)] uppercase">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Stack & Repo Link */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-pcb)] pt-6">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[var(--border-pcb)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.youtubeUrl ? (
                <a
                  href={project.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="WATCH"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#1E6BFF] bg-[#1E6BFF]/10 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--text)] uppercase transition-all hover:bg-[#1E6BFF] hover:text-[#F8FAFC] sm:min-h-0"
                >
                  <Play size={14} />
                  <span>WATCH ON YOUTUBE</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="OPEN"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#1E6BFF] bg-[#1E6BFF]/10 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--text)] uppercase transition-all hover:bg-[#1E6BFF] hover:text-[#F8FAFC] sm:min-h-0"
                >
                  <Github size={14} />
                  <span>VIEW ON GITHUB</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const Projects = ({ onModalChange }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map = { all: PROJECTS.length };
    for (const cat of PROJECT_CATEGORIES) {
      if (cat.id !== 'all') {
        map[cat.id] = PROJECTS.filter((p) => p.category === cat.id).length;
      }
    }
    return map;
  }, []);

  useEffect(() => {
    onModalChange?.(Boolean(selectedProject));
  }, [selectedProject, onModalChange]);

  // Initial scroll reveal for section header
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-projects-reveal]', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Alternating left/right slide-in animations via gsap.matchMedia()
  // Desktop: full ±100px horizontal slide; Mobile: subtle ±24px for natural touch scroll
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('[data-project-card]');
    if (!cards?.length) return;

    const mm = gsap.matchMedia(gridRef);

    mm.add(
      {
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduced } = context.conditions;
        if (reduced) {
          gsap.set(cards, { x: 0, opacity: 1 });
          return;
        }
        const offset = isDesktop ? 100 : 24;
        cards.forEach((card, index) => {
          const fromX = index % 2 === 0 ? -offset : offset;
          gsap.fromTo(
            card,
            { x: fromX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: isDesktop ? 0.85 : 0.65,
              ease: 'power3.out',
              clearProps: 'willChange',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    );

    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => {
      clearTimeout(timer);
      mm.revert();
    };
  }, [activeCategory]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 w-full overflow-x-hidden py-[var(--space-section-y)]"
    >
      <div className="mx-auto max-w-[1440px] px-[var(--space-section-x)]">
        {/* Editorial Chapter Header */}
        <div className="flex flex-col justify-between gap-7 xl:flex-row xl:items-end">
          <div data-projects-reveal className="min-w-0 text-center md:text-left">
            <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase md:justify-start">
              <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
              <span>01 // SELECTED_BUILDS</span>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-[#1E6BFF] md:hidden" />
            </div>
            <h2 className="font-display text-[clamp(1.42rem,7vw,2.15rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--text)] sm:text-[clamp(2rem,4.6vw,4.35rem)]">
              ENGINEERED
              <br />
              <span className="text-[#1E6BFF]">SYSTEMS</span>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div
            data-projects-reveal
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 xl:shrink-0 xl:flex-nowrap"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex min-h-[44px] items-center gap-2 whitespace-nowrap border px-3 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-all duration-300 sm:min-h-0 ${
                    active
                      ? 'border-[#1E6BFF] bg-[#1E6BFF] text-[#F8FAFC] shadow-[0_0_24px_rgba(30,107,255,0.42)] dark:border-[#38BDF8]'
                      : 'border-[var(--border-pcb)] bg-[var(--surface-glass)] text-[var(--text-muted)] hover:border-[var(--accent-bright)] hover:text-[var(--text)]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={active ? 'text-[#F8FAFC]/80' : 'text-[#1E6BFF]'}>
                    {String(counts[cat.id]).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
        >
          {filteredProjects.map((project, idx) => {
            const colSpan =
              activeCategory === 'all' ? project.span : 'md:col-span-6';
            const isWide =
              activeCategory === 'all' && project.span.includes('col-span-7');

            return (
              <article
                key={project.id}
                data-project-card
                role="button"
                tabIndex={0}
                data-cursor-label="SPEC"
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                className={`group pcb-surface-interactive corner-ticks flex flex-col overflow-hidden text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8] ${colSpan}`}
              >
                {/* Top Metadata Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border-pcb)] px-3.5 py-2.5 font-mono text-[9px] tracking-[0.12em] uppercase sm:px-5 sm:py-3 sm:text-[10px] sm:tracking-[0.18em]">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                    <span className="shrink-0 text-[var(--accent-bright)]">{project.code}</span>
                    <span className="shrink-0 text-[#1E6BFF]/60">/</span>
                    <span className="truncate text-[var(--text-muted)]">{project.categoryLabel}</span>
                  </div>
                  <span className="shrink-0 text-[var(--text-muted)]">{project.year}</span>
                </div>

                {/* Visual Viewport */}
                <div
                  className={`relative w-full overflow-hidden border-b border-[var(--border-pcb)] bg-[#070A12] ${
                    isWide ? 'aspect-[16/8.6]' : 'aspect-[16/10]'
                  }`}
                >
                  <ProjectVisuals project={project} />
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <h3 className="break-words font-display text-[clamp(1.06rem,4.8vw,1.25rem)] font-extrabold uppercase tracking-[-0.02em] text-[var(--text)] transition-colors group-hover:text-[var(--accent-bright)] sm:text-[1.7rem]">
                          {project.title}
                        </h3>
                        <p className="mt-1 break-words font-mono text-[10px] tracking-[0.12em] text-[#1E6BFF] uppercase sm:text-[11px] sm:tracking-[0.16em]">
                          {project.subtitle}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-[#1E6BFF] group-hover:bg-[#1E6BFF] group-hover:text-[#F8FAFC]">
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>

                    <p className="mt-4 text-[var(--text-body)] leading-relaxed text-[var(--text-muted)]">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-pcb-soft)] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border-pcb)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[var(--text-muted)] uppercase transition-colors group-hover:border-[#1E6BFF]/45 group-hover:text-[var(--text)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--accent-bright)] uppercase">
                      {String(idx + 1).padStart(2, '0')} // OPEN
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
