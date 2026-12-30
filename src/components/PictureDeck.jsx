import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { DECK_ITEMS } from '../data/portfolioData';
import ImageWithSkeleton from './ImageWithSkeleton';

gsap.registerPlugin(ScrollTrigger);

const SPREAD_SIZE = 5;

const SPREAD_LABELS = [
  { short: '01—05', name: 'AWARDS & HONORS' },
  { short: '06—10', name: 'TEAM & HACKATHONS' },
  { short: '11—15', name: 'EVENTS & KEYNOTES' },
];

const MemoryModal = ({ item, index, total, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#05060A]/92 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[var(--border-pcb-strong)] bg-[var(--surface)] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--border-pcb)] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase sm:text-[11px]">
            <span className="text-[var(--accent-bright)]">
              MEMORY // {String(index + 1).padStart(2, '0')} OF {String(total).padStart(2, '0')}
            </span>
            <span className="hidden h-3 w-px bg-[var(--border-pcb)] sm:inline-block" />
            <span className="hidden truncate text-[var(--text-muted)] sm:inline">{item.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close memory viewer"
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--surface-soft)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
          >
            <X size={16} />
          </button>
        </div>

        {/* Full uncropped image stage */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#05060A] p-3 sm:p-6">
          <ImageWithSkeleton
            src={item.image}
            alt={item.title}
            loading="eager"
            decoding="async"
            fallbackLabel="PHOTO UNAVAILABLE"
            wrapperClassName="relative flex max-h-[62vh] min-h-[200px] w-full max-w-full items-center justify-center overflow-hidden sm:max-h-[68vh]"
            className="max-h-[62vh] w-auto max-w-full object-contain sm:max-h-[68vh]"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous memory"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[var(--border-pcb-strong)] bg-[#05060A]/80 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] sm:left-5"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next memory"
            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[var(--border-pcb-strong)] bg-[#05060A]/80 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] sm:right-5"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Caption footer */}
        <div className="flex shrink-0 flex-col justify-between gap-2 border-t border-[var(--border-pcb)] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
          <div className="min-w-0">
            <div className="font-display text-base font-bold uppercase tracking-tight text-[var(--text)] sm:text-lg">
              {item.title}
            </div>
            <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-[var(--text-muted)] sm:text-xs">
              {item.caption}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-[var(--accent-bright)] uppercase">
            {item.code} // {item.year}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
};

/**
 * Memories — Interactive stacked/fanned picture deck with FIXED 5-card slots
 * organized into spreads (3 spreads × 5 frames = 15 memories).
 * Hovering any card pops it up in place without reordering; clicking opens
 * the full uncropped photo in a keyboard-navigable lightbox.
 */
const PictureDeck = ({ onModalChange }) => {
  const sectionRef = useRef(null);
  const deckWrapRef = useRef(null);
  const totalSpreads = Math.ceil(DECK_ITEMS.length / SPREAD_SIZE);

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [viewportW, setViewportW] = useState(1280);
  const [activeModalIndex, setActiveModalIndex] = useState(null);

  useEffect(() => {
    const sync = () => setViewportW(window.innerWidth);
    sync();
    window.addEventListener('resize', sync, { passive: true });
    return () => window.removeEventListener('resize', sync);
  }, []);

  const isDesktop = viewportW >= 768;

  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef);
    mm.add(
      {
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop } = context.conditions;
        gsap.fromTo(
          '[data-deck-reveal]',
          { y: isDesktop ? 28 : 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isDesktop ? 0.75 : 0.55,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  // Gentle spread swap fade/lift when switching between the 3 sets of 5
  useEffect(() => {
    if (!deckWrapRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.fromTo(
      deckWrapRef.current,
      { opacity: 0.35, y: 12 },
      { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [spreadIndex]);

  useEffect(() => {
    onModalChange?.(activeModalIndex !== null);
  }, [activeModalIndex, onModalChange]);

  const startIdx = spreadIndex * SPREAD_SIZE;
  const visibleItems = DECK_ITEMS.slice(startIdx, startIdx + SPREAD_SIZE);
  const centerSlot = Math.floor(visibleItems.length / 2);
  const captionSlot = hoveredSlot ?? centerSlot;
  const activeItem = visibleItems[captionSlot] || visibleItems[0];
  const stepX = Math.round(isDesktop ? Math.min(215, Math.max(125, viewportW * 0.165)) : Math.max(56, viewportW * 0.18));

  const goSpread = useCallback(
    (next) => {
      setHoveredSlot(null);
      setSpreadIndex((next + totalSpreads) % totalSpreads);
    },
    [totalSpreads]
  );

  const openModal = (globalIdx) => {
    setActiveModalIndex(globalIdx);
  };

  const closeModal = useCallback(() => setActiveModalIndex(null), []);

  const modalPrev = useCallback(() => {
    setActiveModalIndex((prev) => {
      if (prev === null) return null;
      const nextIdx = (prev - 1 + DECK_ITEMS.length) % DECK_ITEMS.length;
      setSpreadIndex(Math.floor(nextIdx / SPREAD_SIZE));
      return nextIdx;
    });
  }, []);

  const modalNext = useCallback(() => {
    setActiveModalIndex((prev) => {
      if (prev === null) return null;
      const nextIdx = (prev + 1) % DECK_ITEMS.length;
      setSpreadIndex(Math.floor(nextIdx / SPREAD_SIZE));
      return nextIdx;
    });
  }, []);

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative z-10 w-full overflow-x-hidden py-[var(--space-section-y)]"
      >
        <div className="mx-auto max-w-[1440px] px-[var(--space-section-x)]">
          {/* Chapter Header */}
          <div className="flex flex-col items-center justify-between gap-6 text-center md:items-start md:text-left lg:flex-row lg:items-end">
            <div data-deck-reveal>
              <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase md:justify-start">
                <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
                <span>05 // MEMORIES_DECK</span>
                <span aria-hidden="true" className="inline-block h-px w-8 bg-[#1E6BFF] md:hidden" />
              </div>
              <h2 className="font-display text-[clamp(1.55rem,7.4vw,2.25rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--text)] sm:text-[clamp(2rem,5.4vw,4.6rem)]">
                MEMORIES<span className="text-[#1E6BFF]">.</span>
              </h2>
            </div>

            <p
              data-deck-reveal
              className="mx-auto max-w-sm font-mono text-xs leading-relaxed text-[var(--text-muted)] md:mx-0 md:border-l md:border-[#1E6BFF]/40 md:pl-4"
            >
              {DECK_ITEMS.length} snapshots across keynotes, hackathons &amp; milestones — hover any frame to pop it forward, click to expand.
            </p>
          </div>

          {/* Spread Selector Strip */}
          <div
            data-deck-reveal
            className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-pcb)] py-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              {SPREAD_LABELS.slice(0, totalSpreads).map((meta, idx) => {
                const isActive = idx === spreadIndex;
                return (
                  <button
                    key={meta.short}
                    type="button"
                    onClick={() => goSpread(idx)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-[44px] items-center gap-2 border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-200 sm:min-h-0 sm:px-3.5 ${
                      isActive
                        ? 'border-[#1E6BFF] bg-[#1E6BFF] text-[#F8FAFC] shadow-[0_0_20px_rgba(30,107,255,0.4)]'
                        : 'border-[var(--border-pcb)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent-bright)] hover:text-[var(--text)]'
                    }`}
                  >
                    <span>{meta.short}</span>
                    <span className={`hidden sm:inline ${isActive ? 'text-[#F8FAFC]/80' : 'opacity-65'}`}>
                      // {meta.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              <span className="mr-1 hidden text-[var(--accent-bright)] sm:inline">
                SET {String(spreadIndex + 1).padStart(2, '0')} / {String(totalSpreads).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => goSpread(spreadIndex - 1)}
                aria-label="Previous memories set"
                className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => goSpread(spreadIndex + 1)}
                aria-label="Next memories set"
                className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Fixed Fanned 5-Card Deck Stage */}
          <div
            ref={deckWrapRef}
            data-deck-reveal
            className="relative mx-auto mt-10 flex h-[clamp(320px,54vw,500px)] w-full items-center justify-center"
            onPointerLeave={() => setHoveredSlot(null)}
          >
            {visibleItems.map((item, slotIdx) => {
              const globalIdx = startIdx + slotIdx;
              const offset = slotIdx - centerSlot;
              const absOff = Math.abs(offset);
              const isCenter = offset === 0;
              const isHovered = hoveredSlot === slotIdx;

              const baseX = offset * stepX;
              const baseY = absOff * (isDesktop ? 16 : 12);
              const baseScale = isCenter ? 1 : Math.max(0.74, 1 - absOff * (isDesktop ? 0.1 : 0.12));
              const baseRotate = offset * (isDesktop ? 5.2 : 4.2);
              const baseZ = 30 - absOff * 2;
              const baseVeil = isCenter ? 0 : Math.min(0.42, absOff * 0.18);

              const translateX = baseX;
              const translateY = isHovered ? baseY - (isCenter ? 20 : 34) : baseY;
              const scale = isHovered ? (isCenter ? 1.05 : Math.min(1.04, baseScale + 0.16)) : baseScale;
              const rotate = isHovered ? baseRotate * 0.2 : baseRotate;
              const zIndex = isHovered ? 50 : baseZ;
              const veilOpacity = isHovered ? 0 : baseVeil;
              const isLit = isHovered || (isCenter && hoveredSlot === null);

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Open memory: ${item.title}`}
                  data-deck-card
                  data-slot={offset}
                  data-hovered={isHovered ? 'true' : 'false'}
                  data-cursor-label="OPEN"
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setHoveredSlot(slotIdx);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') {
                      setHoveredSlot((prev) => (prev === slotIdx ? null : prev));
                    }
                  }}
                  onClick={() => {
                    const isTouchOnly =
                      typeof window !== 'undefined' &&
                      window.matchMedia('(pointer: coarse)').matches &&
                      !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
                    if (isTouchOnly && hoveredSlot !== slotIdx) {
                      setHoveredSlot(slotIdx);
                    } else if (isTouchOnly && hoveredSlot === slotIdx && slotIdx !== centerSlot) {
                      setHoveredSlot(null);
                    } else {
                      openModal(globalIdx);
                    }
                  }}
                  onFocus={() => setHoveredSlot(slotIdx)}
                  onBlur={() => setHoveredSlot((prev) => (prev === slotIdx ? null : prev))}
                  className={`group absolute flex aspect-[4/4.6] w-[clamp(215px,58vw,356px)] flex-col overflow-hidden text-left border bg-[var(--surface)] will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6BFF] ${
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
                  <div className="relative min-h-0 w-full flex-1 overflow-hidden bg-[#070A12]">
                    <ImageWithSkeleton
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      fallbackLabel="PHOTO UNAVAILABLE"
                      wrapperClassName="relative z-10 h-full w-full overflow-hidden"
                      className={`h-full w-full object-cover duration-300 ${item.position || 'object-center'} ${
                        isHovered ? 'scale-[1.03]' : 'scale-100'
                      }`}
                    />
                    {veilOpacity > 0 && (
                      <div
                        className="pointer-events-none absolute inset-0 z-20 bg-[#05060A] transition-opacity duration-300"
                        style={{ opacity: veilOpacity }}
                      />
                    )}
                    <span
                      className={`pointer-events-none absolute right-2.5 top-2.5 z-30 flex h-7 w-7 items-center justify-center border border-[#38BDF8]/70 bg-[#05060A]/80 text-[#38BDF8] transition-opacity duration-200 ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Expand size={12} />
                    </span>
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

          {/* Active / Hovered Card Caption & All-15 Progress Strip */}
          <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center gap-4 text-center">
            <p className="min-h-[2.75rem] font-mono text-xs leading-relaxed text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text)]">{activeItem?.title}</span> — {activeItem?.caption}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1.5" aria-label="Memory index">
              {DECK_ITEMS.map((item, idx) => {
                const isActive = idx === startIdx + captionSlot;
                const inCurrentSpread = idx >= startIdx && idx < startIdx + SPREAD_SIZE;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View ${item.title}`}
                    onClick={() => openModal(idx)}
                    className={`h-1.5 transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#1E6BFF] shadow-[0_0_10px_rgba(30,107,255,0.75)] dark:bg-[#38BDF8]'
                        : inCurrentSpread
                        ? 'w-2.5 bg-[#1E6BFF]/55 hover:bg-[#38BDF8]'
                        : 'w-1.5 bg-[var(--border-pcb-strong)] opacity-45 hover:opacity-90'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {activeModalIndex !== null && (
        <MemoryModal
          item={DECK_ITEMS[activeModalIndex]}
          index={activeModalIndex}
          total={DECK_ITEMS.length}
          onClose={closeModal}
          onPrev={modalPrev}
          onNext={modalNext}
        />
      )}
    </>
  );
};

export default PictureDeck;
