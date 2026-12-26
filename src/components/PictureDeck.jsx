import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DECK_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Interactive stacked/fanned picture deck with FIXED card slots.
 * Cards stay anchored in their assigned positions; hovering (or focusing/tapping)
 * any card pops it smoothly up in place with elevated z-index, straighter tilt,
 * and cobalt border glow, then returns cleanly to its exact original slot on leave.
 */
const PictureDeck = () => {
  const sectionRef = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-deck-reveal]',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const centerIndex = Math.floor(DECK_ITEMS.length / 2);
  const captionIndex = hoveredIndex ?? centerIndex;
  const activeItem = DECK_ITEMS[captionIndex];
  const stepX = isDesktop ? 215 : 86;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative z-10 w-full overflow-x-hidden py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        {/* Chapter Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-deck-reveal>
            <div className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase">
              <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
              <span>04 // FIELD_DECK</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5.4vw,4.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--text)]">
              BUILD <span className="text-[#1E6BFF]">ARCHIVE</span>
            </h2>
          </div>

          <p
            data-deck-reveal
            className="max-w-sm border-l border-[#1E6BFF]/40 pl-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]"
          >
            Hover any frame to pop it forward in place — release to settle it back into its slot.
          </p>
        </div>

        {/* Fixed Fanned Card Deck Stage */}
        <div
          data-deck-reveal
          className="relative mx-auto mt-12 flex h-[390px] w-full items-center justify-center sm:h-[460px] lg:h-[500px]"
          onPointerLeave={() => setHoveredIndex(null)}
        >
          {DECK_ITEMS.map((item, idx) => {
            // Fixed slot offset: -2, -1, 0, +1, +2 (never reorders or swaps)
            const offset = idx - centerIndex;
            const absOff = Math.abs(offset);
            const isCenter = offset === 0;
            const isHovered = hoveredIndex === idx;

            const baseX = offset * stepX;
            const baseY = absOff * (isDesktop ? 16 : 12);
            const baseScale = isCenter ? 1 : Math.max(0.74, 1 - absOff * (isDesktop ? 0.1 : 0.12));
            const baseRotate = offset * (isDesktop ? 5.2 : 4.2);
            const baseZ = 30 - absOff * 2;
            const baseVeil = isCenter ? 0 : Math.min(0.42, absOff * 0.18);

            // In-place pop-up values (horizontal anchor `baseX` stays locked)
            const translateX = baseX;
            const translateY = isHovered ? baseY - (isCenter ? 20 : 34) : baseY;
            const scale = isHovered ? (isCenter ? 1.05 : Math.min(1.04, baseScale + 0.16)) : baseScale;
            const rotate = isHovered ? baseRotate * 0.2 : baseRotate;
            const zIndex = isHovered ? 50 : baseZ;
            const veilOpacity = isHovered ? 0 : baseVeil;
            const isLit = isHovered || (isCenter && hoveredIndex === null);

            const bgClass = item.backdrop === 'light' ? 'bg-white' : 'bg-[#070A12]';

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Inspect ${item.title}`}
                data-deck-card
                data-slot={offset}
                data-hovered={isHovered ? 'true' : 'false'}
                data-cursor-label="VIEW"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredIndex(idx);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') {
                    setHoveredIndex((prev) => (prev === idx ? null : prev));
                  }
                }}
                onClick={() => setHoveredIndex((prev) => (prev === idx ? null : idx))}
                onFocus={() => setHoveredIndex(idx)}
                onBlur={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                className={`group absolute flex h-[300px] w-[248px] flex-col overflow-hidden text-left border bg-[var(--surface)] will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6BFF] sm:h-[368px] sm:w-[310px] lg:h-[404px] lg:w-[356px] ${
                  isLit
                    ? 'border-[#1E6BFF] shadow-[0_28px_72px_-16px_rgba(30,107,255,0.52)] dark:border-[#38BDF8]'
                    : 'border-[var(--border-pcb)] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.45)]'
                }`}
                style={{
                  transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                  zIndex,
                  transition:
                    'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 240ms ease, box-shadow 280ms ease',
                }}
              >
                {/* Frame Header */}
                <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-pcb)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[9.5px] tracking-[0.18em] uppercase">
                  <span className="text-[var(--accent-bright)]">{item.code}</span>
                  <span className="text-[var(--text-muted)]">{item.year}</span>
                </div>

                {/* Image Area */}
                <div className={`relative w-full flex-1 overflow-hidden ${bgClass}`}>
                  {item.backdrop === 'blueprint' && (
                    <div className="pcb-micro-grid pointer-events-none absolute inset-0 opacity-75" />
                  )}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`relative z-10 h-full w-full ${
                      item.fit === 'contain' ? 'object-contain p-5' : 'object-cover'
                    } ${item.position || ''} ${
                      item.id === 'deck-arc'
                        ? '[filter:hue-rotate(92deg)_saturate(1.22)_brightness(1.04)_drop-shadow(0_14px_24px_rgba(30,107,255,0.3))]'
                        : ''
                    } transition-transform duration-300 ${isHovered ? 'scale-[1.03]' : 'scale-100'}`}
                  />
                  {veilOpacity > 0 && (
                    <div
                      className="pointer-events-none absolute inset-0 z-20 bg-[#05060A] transition-opacity duration-300"
                      style={{ opacity: veilOpacity }}
                    />
                  )}
                </div>

                {/* Frame Footer */}
                <div className="shrink-0 border-t border-[var(--border-pcb)] bg-[var(--surface)] px-4 py-3">
                  <div className="font-mono text-[9px] tracking-[0.18em] text-[var(--accent-bright)] uppercase">
                    {item.category}
                  </div>
                  <div className="mt-0.5 truncate font-display text-sm font-bold uppercase tracking-tight text-[var(--text)] sm:text-base">
                    {item.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active / Hovered Card Caption & Static Position Dots */}
        <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center gap-4 text-center">
          <p className="min-h-[2.5rem] font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text)]">{activeItem.title}</span> — {activeItem.caption}
          </p>
          <div className="flex items-center gap-2.5" aria-hidden="true">
            {DECK_ITEMS.map((item, idx) => (
              <span
                key={item.id}
                className={`h-1.5 transition-all duration-300 ${
                  idx === captionIndex
                    ? 'w-9 bg-[#1E6BFF] shadow-[0_0_10px_rgba(30,107,255,0.75)] dark:bg-[#38BDF8]'
                    : 'w-2 bg-[var(--border-pcb-strong)] opacity-45'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PictureDeck;
