import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Mic, ShieldCheck, Users } from 'lucide-react';
import { ADDITIONAL_HONORS, TIMELINE_ITEMS } from '../data/portfolioData';
import ImageWithSkeleton from './ImageWithSkeleton';

gsap.registerPlugin(ScrollTrigger);

const NODE_ICONS = {
  'design-reg': ShieldCheck,
  acpcon: Mic,
  risers: Users,
  education: GraduationCap,
};

const TiltPortrait = ({ src, alt, caption, contain = false, isDocument = false }) => {
  const frameRef = useRef(null);
  const rectRef = useRef(null);
  const tiltRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, raf: 0 });

  const schedule = () => {
    const s = tiltRef.current;
    if (s.raf) return;
    const step = () => {
      s.cx += (s.tx - s.cx) * 0.18;
      s.cy += (s.ty - s.cy) * 0.18;
      if (frameRef.current) {
        frameRef.current.style.transform = `perspective(950px) rotateX(${s.cx.toFixed(2)}deg) rotateY(${s.cy.toFixed(2)}deg)`;
      }
      if (Math.abs(s.tx - s.cx) > 0.04 || Math.abs(s.ty - s.cy) > 0.04) {
        s.raf = requestAnimationFrame(step);
      } else {
        s.cx = s.tx;
        s.cy = s.ty;
        if (frameRef.current) {
          frameRef.current.style.transform = `perspective(950px) rotateX(${s.tx}deg) rotateY(${s.ty}deg)`;
        }
        s.raf = 0;
      }
    };
    s.raf = requestAnimationFrame(step);
  };

  useEffect(() => {
    const s = tiltRef.current;
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, []);

  const handleMove = (e) => {
    const rect = rectRef.current || frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltRef.current.tx = -py * 10;
    tiltRef.current.ty = px * 10;
    schedule();
  };

  const handleLeave = () => {
    rectRef.current = null;
    tiltRef.current.tx = 0;
    tiltRef.current.ty = 0;
    schedule();
  };

  return (
    <div
      ref={frameRef}
      onPointerEnter={(e) => {
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      data-cursor-label={isDocument || contain ? 'PATENT' : 'LIVE'}
      className="relative mx-auto w-full max-w-[340px] corner-ticks border border-[var(--border-pcb-strong)]/60 bg-[var(--bg)] p-2 shadow-[0_24px_60px_-20px_rgba(0,71,171,0.42)] will-change-transform"
      style={{ transform: 'perspective(950px) rotateX(0deg) rotateY(0deg)' }}
    >
      {isDocument ? (
        <>
          <div className="relative aspect-[890/1231] w-full overflow-hidden bg-[#FDF9EE]">
            <ImageWithSkeleton
              src={src}
              alt={alt}
              width={890}
              height={1231}
              loading="lazy"
              decoding="async"
              fallbackLabel="DOCUMENT UNAVAILABLE"
              wrapperClassName="relative z-10 h-full w-full overflow-hidden"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex items-center gap-2 border-t border-[var(--border-pcb)] bg-[var(--surface)] px-2.5 py-2 font-mono text-[8px] leading-snug tracking-[0.08em] text-[var(--accent-bright)] uppercase sm:px-3 sm:text-[9px] sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8] animate-led-pulse" />
            <span className="min-w-0 break-words">{caption}</span>
          </div>
        </>
      ) : (
        <div
          className={`relative w-full overflow-hidden bg-[#070A12] ${
            contain ? 'aspect-[4/3]' : 'aspect-[4/5]'
          }`}
        >
          {contain && <div className="pcb-micro-grid pointer-events-none absolute inset-0 opacity-75" />}
          <ImageWithSkeleton
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            fallbackLabel="PHOTO UNAVAILABLE"
            wrapperClassName="relative z-10 h-full w-full overflow-hidden"
            className={`h-full w-full ${
              contain
                ? 'object-contain p-5 [filter:hue-rotate(92deg)_saturate(1.2)_brightness(1.05)]'
                : 'object-cover object-top [filter:contrast(1.06)_saturate(0.88)]'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(180deg, transparent 58%, rgba(5, 6, 10, 0.88) 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-30 flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-[#38BDF8] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
            <span>{caption}</span>
          </div>
        </div>
      )}
    </div>
  );
};

const Timeline = () => {
  const sectionRef = useRef(null);
  const spineTrackRef = useRef(null);
  const spineFillRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(spineFillRef.current, { scaleY: 1 });
        return;
      }

      gsap.from('[data-timeline-header]', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        spineFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: spineTrackRef.current,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: 0.65,
          },
        }
      );

      const entries = sectionRef.current.querySelectorAll('[data-timeline-entry]');
      entries.forEach((entry) => {
        const dot = entry.querySelector('[data-timeline-dot]');
        gsap.from(entry.querySelector('[data-timeline-card]'), {
          x: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: entry,
            start: 'top 82%',
            once: true,
          },
        });

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.7, borderColor: 'rgba(30, 107, 255, 0.35)' },
            {
              scale: 1,
              borderColor: '#38BDF8',
              boxShadow: '0 0 22px rgba(56, 189, 248, 0.65)',
              duration: 0.45,
              scrollTrigger: {
                trigger: entry,
                start: 'top 72%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      gsap.from('[data-honor-item]', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-honors-grid]',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative z-10 w-full py-[var(--space-section-y)]"
    >
      <div className="mx-auto max-w-[1440px] px-[var(--space-section-x)]">
        {/* Chapter Header */}
        <div data-timeline-header className="mx-auto max-w-5xl text-center md:mx-0 md:text-left">
          <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase md:justify-start">
            <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
            <span>03 // MILESTONES_LOG</span>
            <span aria-hidden="true" className="inline-block h-px w-8 bg-[#1E6BFF] md:hidden" />
          </div>
          <h2 className="font-display text-[clamp(1.28rem,6.1vw,1.9rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--text)] sm:text-[clamp(1.9rem,5.4vw,4.8rem)]">
            <span className="sm:whitespace-nowrap">MILESTONES &amp;</span>
            <br />
            <span className="text-[#1E6BFF]">LEADERSHIP</span>
          </h2>
        </div>

        {/* Vertical Circuit-Line Timeline */}
        <div ref={spineTrackRef} className="relative mt-14 pl-10 sm:pl-16 lg:pl-20">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-[2px] bg-[#1E6BFF]/20 sm:left-[23px] lg:left-[27px]"
          />
          <div
            ref={spineFillRef}
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-[2px] origin-top bg-gradient-to-b from-[#38BDF8] via-[#1E6BFF] to-[#38BDF8] shadow-[0_0_14px_rgba(30,107,255,0.7)] sm:left-[23px] lg:left-[27px]"
          />

          <div className="space-y-10 sm:space-y-12">
            {TIMELINE_ITEMS.map((item) => {
              const Icon = NODE_ICONS[item.id] || Award;
              return (
                <article
                  key={item.id}
                  data-timeline-entry
                  className="relative"
                >
                  {/* Circuit Via Node */}
                  <div
                    data-timeline-dot
                    aria-hidden="true"
                    className="absolute -left-[40px] top-7 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1E6BFF]/40 bg-[var(--bg)] text-[#1E6BFF] dark:text-[#38BDF8] sm:-left-[64px] sm:h-12 sm:w-12 lg:-left-[80px] lg:h-14 lg:w-14"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
                  </div>

                  {/* Horizontal branch trace */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[8px] top-[43px] h-px w-[8px] bg-[#1E6BFF]/50 sm:-left-[16px] sm:top-[51px] sm:w-[16px] lg:-left-[24px] lg:top-[55px] lg:w-[24px]"
                  />

                  <div
                    data-timeline-card
                    className="pcb-surface-interactive corner-ticks min-w-0 p-4 sm:p-8 lg:p-10"
                  >
                    <div
                      className={`grid grid-cols-1 gap-6 sm:gap-8 ${
                        item.image ? 'lg:grid-cols-12 lg:items-center' : ''
                      }`}
                    >
                      <div className={`min-w-0 ${item.image ? 'lg:col-span-7' : ''}`}>
                        {/* Metadata Header */}
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[9.5px] tracking-[0.14em] uppercase sm:gap-3 sm:text-[10px] sm:tracking-[0.2em]">
                          <span className="border border-[#1E6BFF]/40 bg-[#1E6BFF]/10 px-2.5 py-1 text-[var(--accent-bright)]">
                            {item.period}
                          </span>
                          <span className="text-[#1E6BFF]">{item.nodeCode}</span>
                          <span className="min-w-0 break-words text-[var(--text-muted)]">// {item.tag}</span>
                        </div>

                        <div className="mt-4 flex flex-col items-start gap-3 sm:mt-5 sm:flex-row sm:items-center sm:gap-4">
                          {item.logo && (
                            <div
                              className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-[var(--border-pcb)] p-1 sm:h-14 sm:w-14 ${
                                item.logoLightBg ? 'bg-white' : 'bg-[#0A1424]'
                              }`}
                            >
                              <ImageWithSkeleton
                                src={item.logo}
                                alt={item.logoAlt}
                                width={56}
                                height={56}
                                loading="lazy"
                                decoding="async"
                                fallbackLabel="LOGO"
                                wrapperClassName="relative h-full w-full overflow-hidden"
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}
                          <div className="min-w-0 w-full">
                            <h3 className="break-words font-display text-[clamp(0.98rem,4.2vw,1.35rem)] font-extrabold uppercase leading-[1.12] tracking-[-0.02em] text-[var(--text)] sm:text-3xl sm:leading-tight lg:text-4xl">
                              {item.title}
                            </h3>
                            <p className="mt-1 break-words font-mono text-[10px] tracking-[0.1em] text-[var(--accent-bright)] uppercase sm:text-[11px] sm:tracking-[0.12em]">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <p className="mt-5 max-w-2xl text-[var(--text-body)] leading-relaxed text-[var(--text-muted)]">
                          {item.description}
                        </p>

                        {/* Official Patent Office Registration Metadata Grid */}
                        {item.officialSpecs && (
                          <div className="mt-6 grid grid-cols-2 gap-px border border-[var(--border-pcb)] bg-[var(--border-pcb)] sm:grid-cols-3">
                            {item.officialSpecs.map((spec) => (
                              <div key={spec.label} className="min-w-0 bg-[var(--bg)] px-3 py-2.5 sm:px-3.5">
                                <div className="font-mono text-[8.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase sm:tracking-[0.18em]">
                                  {spec.label}
                                </div>
                                <div className="mt-0.5 break-words font-mono text-[11px] font-semibold tracking-[0.04em] text-[var(--text)] sm:text-xs sm:tracking-[0.06em]">
                                  {spec.value}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {item.applicants && (
                          <p className="mt-4 border-l-2 border-[#1E6BFF]/45 pl-3.5 font-mono text-[10.5px] leading-relaxed text-[var(--text-muted)]">
                            {item.applicants}
                          </p>
                        )}

                        {item.highlights && !item.officialSpecs && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {item.highlights.map((chip) => (
                              <span
                                key={chip}
                                className="border border-[var(--border-pcb)] bg-[var(--bg)] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text)]/85 uppercase"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {item.image && (
                        <div className="lg:col-span-5">
                          <TiltPortrait
                            src={item.image}
                            alt={item.imageAlt}
                            caption={item.imageCaption}
                            contain={item.imageContain}
                            isDocument={item.imageDocument}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Verified Honors & Internship Telemetry Strip */}
        <div data-honors-grid className="mt-16 border-t border-[var(--border-pcb)] pt-10">
          <div className="mb-6 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase">
            <Award size={14} className="text-[var(--accent-bright)]" />
            <span>ADDITIONAL_RECOGNITION // VERIFIED_LOGS</span>
          </div>
          <div className="grid grid-cols-1 gap-px border border-[var(--border-pcb)] bg-[var(--border-pcb)] sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_HONORS.map((honor) => (
              <div
                key={honor.title}
                data-honor-item
                className="min-w-0 bg-[var(--bg-soft)] p-4 transition-colors hover:bg-[var(--surface)] sm:p-5"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent-bright)]">
                  {honor.year}
                </div>
                <div className="mt-2 font-display text-sm font-bold uppercase tracking-tight text-[var(--text)]">
                  {honor.title}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                  {honor.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
