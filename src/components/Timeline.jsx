import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Mic, Users } from 'lucide-react';
import { ADDITIONAL_HONORS, TIMELINE_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const NODE_ICONS = {
  acpcon: Mic,
  'tech-defenders': Users,
  education: GraduationCap,
};

const TiltPortrait = ({ src, alt, caption }) => {
  const frameRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      data-cursor-label="LIVE"
      className="relative mx-auto w-full max-w-[340px] corner-ticks border border-[#1E6BFF]/35 bg-[#05060A] p-2 shadow-[0_24px_60px_-20px_rgba(0,71,171,0.55)] transition-transform duration-300 ease-out"
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#070A12]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top [filter:contrast(1.06)_saturate(0.88)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, transparent 58%, rgba(5, 6, 10, 0.88) 100%)',
          }}
        />
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-[#38BDF8] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
          <span>{caption}</span>
        </div>
      </div>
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

      // Scroll-scrubbed vertical PCB circuit spine fill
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

      // Reveal timeline cards & light up circuit via nodes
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
      className="relative z-10 w-full py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        {/* Chapter Header */}
        <div data-timeline-header className="max-w-5xl">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#38BDF8] uppercase">
            <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
            <span>03 // MILESTONES_LOG</span>
          </div>
          <h2 className="font-display text-[clamp(1.9rem,5.4vw,4.8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#F8FAFC]">
            <span className="sm:whitespace-nowrap">MILESTONES &amp;</span>
            <br />
            <span className="text-[#1E6BFF]">LEADERSHIP</span>
          </h2>
        </div>

        {/* Vertical Circuit-Line Timeline */}
        <div ref={spineTrackRef} className="relative mt-14 pl-10 sm:pl-16 lg:pl-20">
          {/* Base dim copper track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[15px] top-2 w-[2px] bg-[#1E6BFF]/18 sm:left-[23px] lg:left-[27px]"
          />
          {/* Scroll-illuminated active cobalt trace */}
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
                    className="absolute -left-[40px] top-7 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1E6BFF]/40 bg-[#05060A] text-[#38BDF8] sm:-left-[64px] sm:h-12 sm:w-12 lg:-left-[80px] lg:h-14 lg:w-14"
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
                  </div>

                  {/* Horizontal branch trace connecting spine to card */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[8px] top-[43px] h-px w-[8px] bg-[#1E6BFF]/50 sm:-left-[16px] sm:top-[51px] sm:w-[16px] lg:-left-[24px] lg:top-[55px] lg:w-[24px]"
                  />

                  <div
                    data-timeline-card
                    className="pcb-surface-interactive corner-ticks p-6 sm:p-8 lg:p-10"
                  >
                    <div
                      className={`grid grid-cols-1 gap-8 ${
                        item.image ? 'lg:grid-cols-12 lg:items-center' : ''
                      }`}
                    >
                      <div className={item.image ? 'lg:col-span-7' : ''}>
                        {/* Metadata Header */}
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase">
                          <span className="border border-[#1E6BFF]/40 bg-[#1E6BFF]/12 px-2.5 py-1 text-[#38BDF8]">
                            {item.period}
                          </span>
                          <span className="text-[#1E6BFF]">{item.nodeCode}</span>
                          <span className="text-[#94A3B8]">// {item.tag}</span>
                        </div>

                        <div className="mt-5 flex items-center gap-4">
                          {item.logo && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden border border-[#1E6BFF]/35 bg-[#0A1424] p-1">
                              <img
                                src={item.logo}
                                alt={item.logoAlt}
                                loading="lazy"
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <h3 className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#F8FAFC] sm:text-3xl lg:text-4xl">
                              {item.title}
                            </h3>
                            <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-[#38BDF8] uppercase">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                          {item.description}
                        </p>

                        {item.highlights && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {item.highlights.map((chip) => (
                              <span
                                key={chip}
                                className="border border-[#1E6BFF]/25 bg-[#05060A] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#F8FAFC]/80 uppercase"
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
        <div data-honors-grid className="mt-16 border-t border-[#1E6BFF]/20 pt-10">
          <div className="mb-6 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-[#94A3B8] uppercase">
            <Award size={14} className="text-[#38BDF8]" />
            <span>ADDITIONAL_RECOGNITION // VERIFIED_LOGS</span>
          </div>
          <div className="grid grid-cols-1 gap-px border border-[#1E6BFF]/20 bg-[#1E6BFF]/20 sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_HONORS.map((honor) => (
              <div
                key={honor.title}
                data-honor-item
                className="bg-[#080B13] p-5 transition-colors hover:bg-[#0C101A]"
              >
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#38BDF8]">
                  {honor.year}
                </div>
                <div className="mt-2 font-display text-sm font-bold uppercase tracking-tight text-[#F8FAFC]">
                  {honor.title}
                </div>
                <div className="mt-1 font-mono text-[10px] text-[#94A3B8]">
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
