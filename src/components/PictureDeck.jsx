import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { DECK_ITEMS } from '../data/portfolioData';
import { useMobileSwipe } from '../hooks/useMobileSwipe';
import ImageWithSkeleton from './ImageWithSkeleton';

gsap.registerPlugin(ScrollTrigger);

const SPREAD_SIZE = 5;

const SPREAD_LABELS = [
  { short: '01—05', name: 'AWARDS & HONORS' },
  { short: '06—10', name: 'TEAM & HACKATHONS' },
  { short: '11—15', name: 'EVENTS & KEYNOTES' },
];

const MemoryModal = ({ item, index, total, onClose, onPrev, onNext }) => {
  const dragWrapRef = useRef(null);
  const outgoingRef = useRef(null);
  const zoomRef = useRef(1);
  const swipeRef = useRef({ active: false, axis: null, startX: 0, startY: 0, dx: 0 });
  const glideTimerRef = useRef(null);
  const [glide, setGlide] = useState(null);

  const triggerStep = useCallback(
    (dir, dragStartX = 0) => {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !item) {
        if (dir === 1) onNext();
        else onPrev();
        return;
      }
      clearTimeout(glideTimerRef.current);
      setGlide({ item, dir, startX: dragStartX, key: `${item.id}-${Date.now()}` });
      if (dir === 1) onNext();
      else onPrev();
      glideTimerRef.current = setTimeout(() => setGlide(null), 320);
    },
    [item, onNext, onPrev]
  );

  useEffect(() => () => clearTimeout(glideTimerRef.current), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') triggerStep(-1);
      else if (e.key === 'ArrowRight') triggerStep(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, triggerStep]);

  // Depth-Zoom Crossfade Glide (outgoing recedes back, incoming glides in from opposite side)
  useLayoutEffect(() => {
    if (!glide) return;
    const outEl = outgoingRef.current;
    const inEl = dragWrapRef.current;
    const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

    if (outEl) {
      outEl.style.transition = 'none';
      outEl.style.transform = `translate3d(${glide.startX}px, 0, 0) scale(1)`;
      outEl.style.opacity = '1';
      void outEl.offsetWidth;
      outEl.style.transition = `transform 300ms ${ease}, opacity 300ms ${ease}`;
      outEl.style.transform = `translate3d(${glide.dir === 1 ? '-40%' : '40%'}, 0, 0) scale(0.92)`;
      outEl.style.opacity = '0';
    }

    if (inEl) {
      inEl.style.transition = 'none';
      inEl.style.transform = `translate3d(${glide.dir === 1 ? '30%' : '-30%'}, 0, 0) scale(0.96)`;
      inEl.style.opacity = '0';
      void inEl.offsetWidth;
      inEl.style.transition = `transform 300ms ${ease}, opacity 300ms ${ease}`;
      inEl.style.transform = 'translate3d(0px, 0, 0) scale(1)';
      inEl.style.opacity = '1';
    }
  }, [glide]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1 || zoomRef.current > 1.05) {
      swipeRef.current.active = false;
      return;
    }
    const t = e.touches[0];
    swipeRef.current = { active: true, axis: null, startX: t.clientX, startY: t.clientY, dx: 0 };
  };

  const handleTouchMove = (e) => {
    const s = swipeRef.current;
    if (!s.active || e.touches.length !== 1 || zoomRef.current > 1.05) return;
    const t = e.touches[0];
    const dx = t.clientX - s.startX;
    const dy = t.clientY - s.startY;
    s.dx = dx;

    if (s.axis === null) {
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
        s.axis = 'x';
        if (dragWrapRef.current) dragWrapRef.current.style.transition = 'none';
      } else if (Math.abs(dy) >= Math.abs(dx) && Math.abs(dy) > 10) {
        s.axis = 'y';
      }
    }

    if (s.axis === 'x' && dragWrapRef.current) {
      const clamped = Math.max(-130, Math.min(130, dx));
      const scale = Math.max(0.94, 1 - Math.abs(clamped) * 0.00045);
      dragWrapRef.current.style.transform = `translate3d(${clamped}px, 0, 0) scale(${scale.toFixed(4)})`;
    }
  };

  const finishSwipe = (cancelled) => {
    const s = swipeRef.current;
    if (!s.active) return;
    const { axis, dx } = s;
    s.active = false;
    s.axis = null;

    if (axis !== 'x' || zoomRef.current > 1.05) return;
    const clamped = Math.max(-130, Math.min(130, dx));
    if (!cancelled && Math.abs(dx) > 50) {
      triggerStep(dx < 0 ? 1 : -1, clamped);
    } else if (dragWrapRef.current) {
      dragWrapRef.current.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      dragWrapRef.current.style.transform = 'translate3d(0px, 0, 0) scale(1)';
    }
  };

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

        {/* Full uncropped image stage (Depth-Zoom Crossfade Glide swipe at 1x) */}
        <div
          className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center overflow-hidden bg-[#05060A] p-3 sm:p-6"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => finishSwipe(false)}
          onTouchCancel={() => finishSwipe(true)}
        >
          {glide && (
            <div
              key={glide.key}
              ref={outgoingRef}
              aria-hidden="true"
              data-memory-outgoing
              className="pointer-events-none absolute inset-0 flex items-center justify-center p-3 will-change-[transform,opacity] sm:p-6"
            >
              <img
                src={glide.item.image}
                alt=""
                draggable="false"
                className="max-h-[62vh] w-auto max-w-full select-none object-contain sm:max-h-[68vh]"
              />
            </div>
          )}

          <div
            ref={dragWrapRef}
            data-memory-incoming
            className="relative flex w-full items-center justify-center will-change-[transform,opacity]"
          >
            <ImageWithSkeleton
              src={item.image}
              alt={item.title}
              loading="eager"
              decoding="async"
              draggable="false"
              fallbackLabel="PHOTO UNAVAILABLE"
              wrapperClassName="relative flex max-h-[62vh] min-h-[200px] w-full max-w-full items-center justify-center overflow-hidden sm:max-h-[68vh]"
              className="max-h-[62vh] w-auto max-w-full select-none object-contain sm:max-h-[68vh]"
            />
          </div>

          <span className="pointer-events-none absolute bottom-2.5 left-1/2 z-20 -translate-x-1/2 border border-[#1E6BFF]/40 bg-[#05060A]/88 px-2.5 py-0.5 font-mono text-[8.5px] tracking-[0.2em] text-[#CBD5E1] uppercase md:hidden">
            ← SWIPE →
          </span>

          <button
            type="button"
            onClick={() => triggerStep(-1)}
            aria-label="Previous memory"
            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[var(--border-pcb-strong)] bg-[#05060A]/80 text-[#F8FAFC] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] sm:left-5"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => triggerStep(1)}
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

  // Physical Photo Fling & Shuffle choreography refs (mobile swipe only)
  const dragStateRef = useRef({ top: null, next: null });
  const flingBusyRef = useRef(false);
  const flingTimerRef = useRef(null);
  const pendingSwipeAnimRef = useRef(null);

  useEffect(() => () => clearTimeout(flingTimerRef.current), []);

  // Coordinate spread entrance after a physical fling/shuffle (falls back to gentle fade for button clicks)
  useLayoutEffect(() => {
    const wrap = deckWrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const swipeDir = pendingSwipeAnimRef.current;
    pendingSwipeAnimRef.current = null;
    if (reduced) return;

    const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
    if (swipeDir === 'prev') {
      const incoming = wrap.querySelector('[data-deck-card][data-slot="0"]');
      const settling = wrap.querySelector('[data-deck-card][data-slot="1"]');
      if (incoming) {
        incoming.style.transition = 'none';
        incoming.style.zIndex = '42';
        incoming.style.opacity = '0.9';
        incoming.style.transform = 'translate3d(-110%, 10px, 0) scale(0.96) rotate(-10deg)';
        void incoming.offsetWidth;
        incoming.style.transition = `transform 320ms ${ease}, opacity 320ms ${ease}`;
        incoming.style.transform = 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)';
        incoming.style.opacity = '1';
      }
      if (settling) {
        const restTransform = `translate3d(${settling.dataset.tx}px, ${settling.dataset.ty}px, 0) scale(${settling.dataset.scale}) rotate(${settling.dataset.rot}deg)`;
        settling.style.transition = 'none';
        settling.style.zIndex = '32';
        settling.style.transform = 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)';
        void settling.offsetWidth;
        settling.style.transition = `transform 320ms ${ease}`;
        settling.style.transform = restTransform;
      }
      clearTimeout(flingTimerRef.current);
      flingTimerRef.current = setTimeout(() => {
        if (incoming) {
          incoming.style.transition = '';
          incoming.style.zIndex = '';
          incoming.style.opacity = '';
        }
        if (settling) {
          settling.style.transition = '';
          settling.style.zIndex = '';
        }
        flingBusyRef.current = false;
      }, 340);
      return;
    }

    if (swipeDir === 'next') {
      const incoming = wrap.querySelector('[data-deck-card][data-slot="0"]');
      if (incoming) {
        incoming.style.transition = 'none';
        incoming.style.transform = 'translate3d(0px, 6px, 0) scale(0.96) rotate(2deg)';
        void incoming.offsetWidth;
        incoming.style.transition = `transform 300ms ${ease}`;
        incoming.style.transform = 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)';
      }
      clearTimeout(flingTimerRef.current);
      flingTimerRef.current = setTimeout(() => {
        if (incoming) incoming.style.transition = '';
        flingBusyRef.current = false;
      }, 320);
      return;
    }

    gsap.fromTo(
      wrap,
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

  const readPose = (el) => ({
    x: Number(el.dataset.tx) || 0,
    y: Number(el.dataset.ty) || 0,
    s: Number(el.dataset.scale) || 1,
    r: Number(el.dataset.rot) || 0,
    z: el.dataset.z || '',
  });

  const handleSwipeDrag = useCallback((dx) => {
    const wrap = deckWrapRef.current;
    if (!wrap || flingBusyRef.current) return;
    const ds = dragStateRef.current;
    const topCard =
      ds.top ||
      wrap.querySelector('[data-deck-card][data-hovered="true"]') ||
      wrap.querySelector('[data-deck-card][data-slot="0"]');
    if (!topCard) return;
    ds.top = topCard;

    const nextSlot = dx < 0 ? '1' : '-1';
    const nextCard = wrap.querySelector(`[data-deck-card][data-slot="${nextSlot}"]`);
    if (ds.next && ds.next !== nextCard) {
      const prevPose = readPose(ds.next);
      ds.next.style.transition = '';
      ds.next.style.transform = `translate3d(${prevPose.x}px, ${prevPose.y}px, 0) scale(${prevPose.s}) rotate(${prevPose.r}deg)`;
    }
    ds.next = nextCard;

    const tp = readPose(topCard);
    const dipY = Math.abs(dx) * 0.08;
    const tilt = dx * 0.06;
    topCard.style.transition = 'none';
    topCard.style.zIndex = '45';
    topCard.style.transform = `translate3d(${tp.x + dx}px, ${tp.y + dipY}px, 0) scale(${tp.s}) rotate(${(tp.r + tilt).toFixed(2)}deg)`;

    if (nextCard) {
      const np = readPose(nextCard);
      const progress = Math.min(1, Math.abs(dx) / 140);
      const liftScale = np.s + (Math.max(np.s, 0.98) - np.s) * progress;
      const straightRot = np.r * (1 - progress * 0.72);
      const liftY = np.y * (1 - progress * 0.5);
      const pullX = np.x * (1 - progress * 0.28);
      nextCard.style.transition = 'none';
      nextCard.style.transform = `translate3d(${pullX.toFixed(1)}px, ${liftY.toFixed(1)}px, 0) scale(${liftScale.toFixed(3)}) rotate(${straightRot.toFixed(2)}deg)`;
    }
  }, []);

  const handleSwipeDragEnd = useCallback(
    (triggered, dx) => {
      const ds = dragStateRef.current;
      const topCard = ds.top;
      const nextCard = ds.next;
      ds.top = null;
      ds.next = null;
      const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

      if (!topCard) return;

      if (!triggered) {
        const tp = readPose(topCard);
        topCard.style.transition = `transform 250ms ${ease}`;
        topCard.style.transform = `translate3d(${tp.x}px, ${tp.y}px, 0) scale(${tp.s}) rotate(${tp.r}deg)`;
        topCard.style.zIndex = tp.z;
        if (nextCard) {
          const np = readPose(nextCard);
          nextCard.style.transition = `transform 250ms ${ease}`;
          nextCard.style.transform = `translate3d(${np.x}px, ${np.y}px, 0) scale(${np.s}) rotate(${np.r}deg)`;
        }
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        goSpread(dx < 0 ? spreadIndex + 1 : spreadIndex - 1);
        return;
      }

      if (dx < 0) {
        // Swipe Left (Next): fling top card out on curved left arc while next card springs to 1/0°
        flingBusyRef.current = true;
        topCard.style.transition = `transform 320ms ${ease}, opacity 320ms ${ease}`;
        topCard.style.transform = 'translate3d(-120%, 24px, 0) rotate(-14deg)';
        topCard.style.opacity = '0';
        if (nextCard) {
          nextCard.style.zIndex = '35';
          nextCard.style.transition = `transform 320ms ${ease}`;
          nextCard.style.transform = 'translate3d(0px, 0px, 0) scale(1) rotate(0deg)';
        }
        clearTimeout(flingTimerRef.current);
        flingTimerRef.current = setTimeout(() => {
          topCard.style.transition = '';
          topCard.style.opacity = '';
          topCard.style.zIndex = '';
          if (nextCard) {
            nextCard.style.transition = '';
            nextCard.style.zIndex = '';
          }
          pendingSwipeAnimRef.current = 'next';
          goSpread(spreadIndex + 1);
        }, 320);
      } else {
        // Swipe Right (Previous): reset drag inline styles and pull previous photo in from left edge
        flingBusyRef.current = true;
        const tp = readPose(topCard);
        topCard.style.transition = '';
        topCard.style.zIndex = '';
        topCard.style.transform = `translate3d(${tp.x}px, ${tp.y}px, 0) scale(${tp.s}) rotate(${tp.r}deg)`;
        if (nextCard) {
          const np = readPose(nextCard);
          nextCard.style.transition = '';
          nextCard.style.transform = `translate3d(${np.x}px, ${np.y}px, 0) scale(${np.s}) rotate(${np.r}deg)`;
        }
        pendingSwipeAnimRef.current = 'prev';
        goSpread(spreadIndex - 1);
      }
    },
    [goSpread, spreadIndex]
  );

  const isDeckSwipeDisabled = useCallback(() => flingBusyRef.current, []);

  const swipe = useMobileSwipe({
    onDrag: handleSwipeDrag,
    onDragEnd: handleSwipeDragEnd,
    disabled: isDeckSwipeDisabled,
  });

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
            className="relative mx-auto mt-10 flex h-[clamp(320px,54vw,500px)] w-full items-center justify-center touch-pan-y"
            onPointerLeave={() => setHoveredSlot(null)}
            {...swipe.handlers}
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
                  data-tx={translateX}
                  data-ty={translateY}
                  data-scale={scale}
                  data-rot={rotate}
                  data-z={zIndex}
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
                    if (swipe.shouldSuppressClick()) return;
                    const isTouchOnly =
                      typeof window !== 'undefined' &&
                      window.matchMedia('(pointer: coarse)').matches &&
                      !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
                    if (isTouchOnly && slotIdx !== centerSlot && hoveredSlot !== slotIdx) {
                      setHoveredSlot(slotIdx);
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

          {/* Subtle Mobile-Only Swipe Cue */}
          <div className="mt-3 flex items-center justify-center font-mono text-[10px] tracking-[0.24em] text-[var(--text-muted)]/80 uppercase md:hidden">
            ← SWIPE →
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
