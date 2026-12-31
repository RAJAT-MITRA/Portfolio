import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ChevronLeft, ChevronRight, RotateCcw, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { useMobileSwipe } from '../hooks/useMobileSwipe';
import ImageWithSkeleton from './ImageWithSkeleton';

gsap.registerPlugin(ScrollTrigger);

const TOTAL = CERTIFICATES.length;

// Slot offset geometry for depth-layered physical card stack
const getSlotPose = (depth, compact) => {
  const stepX = compact ? 9 : 15;
  const stepY = compact ? 9 : 13;
  if (depth === 0) {
    return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 40 };
  }
  if (depth <= 4) {
    return {
      x: depth * stepX,
      y: depth * stepY,
      scale: Math.max(0.84, 1 - depth * 0.04),
      rotate: depth * 1.4,
      opacity: Math.max(0.32, 1 - depth * 0.16),
      zIndex: 40 - depth * 5,
    };
  }
  return {
    x: 4.4 * stepX,
    y: 4.4 * stepY,
    scale: 0.82,
    rotate: 5.8,
    opacity: 0,
    zIndex: 10 + (TOTAL - depth),
  };
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.25;

const DOUBLE_TAP_ZOOM = 2.5;

const getTouchDistance = (t1, t2) =>
  Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

const CertificateModal = ({ cert, index, total, onClose, onStep }) => {
  const viewportRef = useRef(null);
  const imgRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [rotated, setRotated] = useState(false);
  const [vpSize, setVpSize] = useState({ w: 0, h: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const panRef = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(1);
  const rotatedRef = useRef(false);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const pinchRef = useRef({ active: false, startDist: 0, startZoom: 1, baseX: 0, baseY: 0, midX: 0, midY: 0 });
  const touchPanRef = useRef({ active: false, moved: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const lastTapRef = useRef({ time: 0, x: 0, y: 0 });
  const wasOpenRef = useRef(false);

  const handleImgNode = useCallback((el) => {
    imgRef.current = el;
  }, []);

  const applyTransform = useCallback(
    (nextZoom = zoomRef.current, px = panRef.current.x, py = panRef.current.y, isRot = rotatedRef.current) => {
      const el = imgRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${nextZoom}) rotate(${isRot ? 90 : 0}deg)`;
    },
    []
  );

  const clampPan = useCallback((px, py, nextZoom) => {
    if (nextZoom <= 1) return { x: 0, y: 0 };
    const vp = viewportRef.current;
    const img = imgRef.current;
    if (!vp || !img) return { x: px, y: py };
    const visualW = rotatedRef.current ? img.offsetHeight : img.offsetWidth;
    const visualH = rotatedRef.current ? img.offsetWidth : img.offsetHeight;
    const maxX = Math.max(48, (visualW * nextZoom - vp.clientWidth) * 0.5 + 48);
    const maxY = Math.max(48, (visualH * nextZoom - vp.clientHeight) * 0.5 + 48);
    return {
      x: Math.max(-maxX, Math.min(maxX, px)),
      y: Math.max(-maxY, Math.min(maxY, py)),
    };
  }, []);

  const updateZoom = useCallback((rawNext) => {
    const next = Math.round(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, rawNext)) * 100) / 100;
    zoomRef.current = next;
    const clamped = clampPan(panRef.current.x, panRef.current.y, next);
    panRef.current = clamped;
    setZoom(next);
    applyTransform(next, clamped.x, clamped.y);
  }, [applyTransform, clampPan]);

  const resetZoom = useCallback(() => {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setZoom(1);
    applyTransform(1, 0, 0);
  }, [applyTransform]);

  const toggleRotate = useCallback(() => {
    const nextRot = !rotatedRef.current;
    rotatedRef.current = nextRot;
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setRotated(nextRot);
    setZoom(1);
    requestAnimationFrame(() => applyTransform(1, 0, 0, nextRot));
  }, [applyTransform]);

  // Reset zoom & pan cleanly on certificate change; reset rotation only when modal opens/closes
  useEffect(() => {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    setZoom(1);
    if (!cert) {
      wasOpenRef.current = false;
      rotatedRef.current = false;
      setRotated(false);
      return;
    }
    if (!wasOpenRef.current) {
      wasOpenRef.current = true;
      rotatedRef.current = false;
      setRotated(false);
    }
    const keepRot = rotatedRef.current;
    requestAnimationFrame(() => applyTransform(1, 0, 0, keepRot));
  }, [cert, applyTransform]);

  // Track lightbox viewport dimensions live for exact 90deg edge-to-edge fit & physical orientation changes
  useEffect(() => {
    if (!cert) return;
    const measure = () => {
      const vp = viewportRef.current;
      if (vp) setVpSize({ w: vp.clientWidth, h: vp.clientHeight });
    };
    const onOrient = () => {
      // If user physically turns the phone to landscape, clear manual 90deg CSS rotate automatically
      if (window.innerWidth > window.innerHeight && rotatedRef.current) {
        rotatedRef.current = false;
        setRotated(false);
      }
      zoomRef.current = 1;
      panRef.current = { x: 0, y: 0 };
      setZoom(1);
      requestAnimationFrame(() => {
        measure();
        applyTransform(1, 0, 0, rotatedRef.current);
      });
    };

    const rafId = requestAnimationFrame(measure);
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('orientationchange', onOrient, { passive: true });
    const ro =
      typeof ResizeObserver !== 'undefined' && viewportRef.current
        ? new ResizeObserver(measure)
        : null;
    if (ro && viewportRef.current) ro.observe(viewportRef.current);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', onOrient);
      ro?.disconnect();
    };
  }, [cert, rotated, applyTransform]);

  useEffect(() => {
    if (!cert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        updateZoom(zoomRef.current + ZOOM_STEP);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        updateZoom(zoomRef.current - ZOOM_STEP);
      } else if (e.key === '0') {
        e.preventDefault();
        resetZoom();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        toggleRotate();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cert, onClose, onStep, updateZoom, resetZoom, toggleRotate]);

  // Non-passive wheel listener so mouse wheel smoothly zooms the certificate
  useEffect(() => {
    const vp = viewportRef.current;
    if (!cert || !vp) return;
    const onWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      updateZoom(zoomRef.current + delta);
    };
    vp.addEventListener('wheel', onWheel, { passive: false });
    return () => vp.removeEventListener('wheel', onWheel);
  }, [cert, updateZoom]);

  // Touch pinch-to-zoom (1x–3.5x), 1x swipe-to-navigate (>50px), zoomed 1-finger pan & double-tap zoom
  useEffect(() => {
    const vp = viewportRef.current;
    if (!cert || !vp) return;

    const SWIPE_THRESHOLD = 50;
    const MAX_SWIPE_DRAG = 130;
    const AXIS_LOCK = 10;

    const onTouchStart = (e) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const [t1, t2] = e.touches;
        const rect = vp.getBoundingClientRect();
        pinchRef.current = {
          active: true,
          startDist: Math.max(10, getTouchDistance(t1, t2)),
          startZoom: zoomRef.current,
          baseX: panRef.current.x,
          baseY: panRef.current.y,
          midX: (t1.clientX + t2.clientX) * 0.5 - (rect.left + rect.width * 0.5),
          midY: (t1.clientY + t2.clientY) * 0.5 - (rect.top + rect.height * 0.5),
        };
        touchPanRef.current.active = false;
        touchPanRef.current.canSwipe = false;
        touchPanRef.current.axis = null;
        setIsDragging(true);
      } else if (e.touches.length === 1) {
        const t = e.touches[0];
        touchPanRef.current = {
          active: true,
          moved: false,
          canSwipe: zoomRef.current <= 1.05,
          axis: null,
          dx: 0,
          startX: t.clientX,
          startY: t.clientY,
          baseX: panRef.current.x,
          baseY: panRef.current.y,
        };
        if (zoomRef.current > 1.05) {
          setIsDragging(true);
        }
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length === 2 && pinchRef.current.active) {
        e.preventDefault();
        const [t1, t2] = e.touches;
        const curDist = getTouchDistance(t1, t2);
        const ratio = curDist / pinchRef.current.startDist;
        const nextZoom = Math.round(
          Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, pinchRef.current.startZoom * ratio)) * 100
        ) / 100;
        const scaleChange = nextZoom / Math.max(MIN_ZOOM, pinchRef.current.startZoom);
        const rect = vp.getBoundingClientRect();
        const curMidX = (t1.clientX + t2.clientX) * 0.5 - (rect.left + rect.width * 0.5);
        const curMidY = (t1.clientY + t2.clientY) * 0.5 - (rect.top + rect.height * 0.5);
        const rawX = pinchRef.current.baseX * scaleChange + (curMidX - pinchRef.current.midX);
        const rawY = pinchRef.current.baseY * scaleChange + (curMidY - pinchRef.current.midY);
        const clamped = clampPan(rawX, rawY, nextZoom);
        zoomRef.current = nextZoom;
        panRef.current = clamped;
        setZoom(nextZoom);
        applyTransform(nextZoom, clamped.x, clamped.y);
      } else if (e.touches.length === 1 && touchPanRef.current.active) {
        const tp = touchPanRef.current;
        const t = e.touches[0];
        const dx = t.clientX - tp.startX;
        const dy = t.clientY - tp.startY;
        tp.dx = dx;
        if (Math.hypot(dx, dy) > 8) {
          tp.moved = true;
        }
        if (zoomRef.current > 1.05) {
          e.preventDefault();
          tp.canSwipe = false;
          const clamped = clampPan(tp.baseX + dx, tp.baseY + dy, zoomRef.current);
          panRef.current = clamped;
          applyTransform(zoomRef.current, clamped.x, clamped.y);
        } else if (tp.canSwipe) {
          if (tp.axis === null) {
            const absX = Math.abs(dx);
            const absY = Math.abs(dy);
            if (absX > absY && absX > AXIS_LOCK) {
              tp.axis = 'x';
              if (imgRef.current) imgRef.current.style.transition = 'opacity 250ms ease-out';
            } else if (absY >= absX && absY > AXIS_LOCK) {
              tp.axis = 'y';
            }
          }
          if (tp.axis === 'x') {
            e.preventDefault();
            const clampedDx = Math.max(-MAX_SWIPE_DRAG, Math.min(MAX_SWIPE_DRAG, dx));
            applyTransform(1, clampedDx, 0, rotatedRef.current);
          }
        }
      }
    };

    const onTouchEnd = (e) => {
      if (pinchRef.current.active && e.touches.length < 2) {
        pinchRef.current.active = false;
        if (zoomRef.current <= 1.04) {
          zoomRef.current = 1;
          panRef.current = { x: 0, y: 0 };
          setZoom(1);
          applyTransform(1, 0, 0);
        }
        setIsDragging(false);
        return;
      }

      if (touchPanRef.current.active && e.touches.length === 0) {
        const { moved: wasMoved, startX: sx, startY: sy, canSwipe, axis, dx } = touchPanRef.current;
        touchPanRef.current.active = false;
        touchPanRef.current.canSwipe = false;
        touchPanRef.current.axis = null;
        setIsDragging(false);

        if (canSwipe && axis === 'x' && zoomRef.current <= 1.05) {
          if (imgRef.current) {
            imgRef.current.style.transition =
              'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease-out';
          }
          if (e.type !== 'touchcancel' && Math.abs(dx) > SWIPE_THRESHOLD) {
            panRef.current = { x: 0, y: 0 };
            applyTransform(1, 0, 0, rotatedRef.current);
            onStep(dx < 0 ? 1 : -1);
          } else {
            panRef.current = { x: 0, y: 0 };
            applyTransform(1, 0, 0, rotatedRef.current);
          }
          return;
        }

        if (!wasMoved) {
          const now = Date.now();
          const dt = now - lastTapRef.current.time;
          const dist = Math.hypot(sx - lastTapRef.current.x, sy - lastTapRef.current.y);
          if (dt > 0 && dt < 300 && dist < 28) {
            e.preventDefault();
            lastTapRef.current = { time: 0, x: 0, y: 0 };
            if (zoomRef.current > 1.05) resetZoom();
            else updateZoom(DOUBLE_TAP_ZOOM);
          } else {
            lastTapRef.current = { time: now, x: sx, y: sy };
          }
        }
      }
    };

    vp.addEventListener('touchstart', onTouchStart, { passive: false });
    vp.addEventListener('touchmove', onTouchMove, { passive: false });
    vp.addEventListener('touchend', onTouchEnd, { passive: false });
    vp.addEventListener('touchcancel', onTouchEnd, { passive: false });

    return () => {
      vp.removeEventListener('touchstart', onTouchStart);
      vp.removeEventListener('touchmove', onTouchMove);
      vp.removeEventListener('touchend', onTouchEnd);
      vp.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [cert, applyTransform, clampPan, onStep, resetZoom, updateZoom]);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch' || zoomRef.current <= 1) return;
    e.preventDefault();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseX: panRef.current.x,
      baseY: panRef.current.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || !dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const clamped = clampPan(dragRef.current.baseX + dx, dragRef.current.baseY + dy, zoomRef.current);
    panRef.current = clamped;
    applyTransform(zoomRef.current, clamped.x, clamped.y);
  };

  const handlePointerUp = (e) => {
    if (e.pointerType === 'touch' || !dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const handleDoubleClick = () => {
    if (zoomRef.current > 1.05) resetZoom();
    else updateZoom(DOUBLE_TAP_ZOOM);
  };

  if (!cert || typeof document === 'undefined') return null;

  const counter = `${String(index + 1).padStart(2, '0')} OF ${String(total).padStart(2, '0')}`;
  const zoomPct = Math.round(zoom * 100);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      data-lenis-prevent
      data-cert-lightbox
      data-rotated={rotated ? 'true' : 'false'}
      className={`fixed inset-0 z-[99990] flex items-center justify-center overflow-hidden bg-[var(--modal-backdrop)] ${
        rotated ? 'p-0' : 'p-3 sm:p-6'
      }`}
      onClick={() => {
        if (zoomRef.current <= 1.05) onClose();
      }}
    >
      <div
        data-lenis-prevent
        className={`relative flex flex-col overflow-hidden bg-[var(--surface)] shadow-[0_0_60px_rgba(0,71,171,0.34)] [contain:layout_paint] ${
          rotated
            ? 'h-screen w-screen max-w-none max-h-none border-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] supports-[height:100dvh]:h-[100dvh]'
            : 'max-h-[92vh] w-full max-w-5xl corner-ticks border border-[var(--border-pcb-strong)]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Header Bar with Zoom & Rotate Controls */}
        <div className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--border-pcb)] bg-[var(--surface)] px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[var(--accent-bright)] uppercase">
            <span className="shrink-0">CERT // {counter}</span>
            <span className="hidden text-[#1E6BFF] sm:inline">//</span>
            <span className="hidden truncate text-[var(--text-muted)] sm:inline">{cert.tag}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center border border-[var(--border-pcb)] bg-[var(--bg)]">
              <button
                type="button"
                onClick={() => updateZoom(zoom - ZOOM_STEP)}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out certificate"
                className="flex h-11 w-11 items-center justify-center text-[var(--text)] transition-colors hover:bg-[#1E6BFF]/15 hover:text-[var(--accent-bright)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
              >
                <ZoomOut size={15} />
              </button>
              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset certificate zoom to 100%"
                title="Reset zoom (0)"
                className="h-11 min-w-[50px] border-x border-[var(--border-pcb)] px-2 font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--text)] transition-colors hover:bg-[#1E6BFF]/15 hover:text-[var(--accent-bright)] sm:h-9"
              >
                {zoomPct}%
              </button>
              <button
                type="button"
                onClick={() => updateZoom(zoom + ZOOM_STEP)}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in certificate"
                className="flex h-11 w-11 items-center justify-center text-[var(--text)] transition-colors hover:bg-[#1E6BFF]/15 hover:text-[var(--accent-bright)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-9 sm:w-9"
              >
                <ZoomIn size={15} />
              </button>
            </div>

            {/* Rotate 90° Landscape Toggle */}
            <button
              type="button"
              onClick={toggleRotate}
              aria-label={rotated ? 'Exit rotated landscape view' : 'Rotate certificate 90 degrees'}
              aria-pressed={rotated}
              title={rotated ? 'Exit rotate (R)' : 'Rotate 90° (R)'}
              className={`flex h-11 w-11 shrink-0 items-center justify-center border transition-colors sm:h-9 sm:w-9 ${
                rotated
                  ? 'border-[#1E6BFF] bg-[#1E6BFF] text-[#F8FAFC]'
                  : 'border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text)] hover:border-[#1E6BFF] hover:text-[var(--accent-bright)]'
              }`}
            >
              <RotateCw size={15} />
            </button>

            {zoom > 1 && (
              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset certificate view"
                title="Reset view"
                className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
              >
                <RotateCcw size={14} />
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] sm:h-9 sm:w-9"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Interactive Zoom & Pan Certificate Viewport */}
        <div
          ref={viewportRef}
          data-lenis-prevent
          data-cert-zoom-viewport
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={handleDoubleClick}
          className={`relative flex min-h-[260px] flex-1 select-none items-center justify-center overflow-hidden bg-[#070A12] ${
            rotated ? 'p-2' : 'p-4 sm:min-h-[380px] sm:p-6'
          } ${
            zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
          }`}
          style={{ touchAction: 'none' }}
        >
          <ImageWithSkeleton
            imageRef={handleImgNode}
            src={cert.image}
            alt={`${cert.title} — ${cert.issuer}`}
            loading="eager"
            decoding="async"
            draggable="false"
            fallbackLabel="CERTIFICATE UNAVAILABLE"
            wrapperClassName={
              rotated
                ? 'relative flex h-full w-full items-center justify-center overflow-visible'
                : 'relative flex max-h-[66vh] min-h-[220px] w-full max-w-full items-center justify-center overflow-visible'
            }
            className={
              rotated
                ? 'shrink-0 select-none object-contain shadow-[0_20px_60px_rgba(0,0,0,0.6)] will-change-transform'
                : 'max-h-[66vh] w-auto max-w-full select-none object-contain shadow-[0_20px_60px_rgba(0,0,0,0.6)] will-change-transform'
            }
            style={{
              ...(rotated && vpSize.w > 0 && vpSize.h > 0
                ? {
                    width: `${Math.max(120, vpSize.h - 20)}px`,
                    height: `${Math.max(120, vpSize.w - 20)}px`,
                    maxWidth: 'none',
                    maxHeight: 'none',
                  }
                : null),
              transform: `translate3d(0px, 0px, 0) scale(1) rotate(${rotated ? 90 : 0}deg)`,
              transition: isDragging
                ? 'opacity 250ms ease-out'
                : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease-out',
            }}
          />

          <div className="pointer-events-none absolute bottom-3 right-3 border border-[#1E6BFF]/45 bg-[#05060A]/95 px-2.5 py-1 font-mono text-[8.5px] tracking-[0.16em] text-[#E2E8F0] uppercase">
            <span className="sm:hidden">
              {zoom > 1
                ? 'DRAG TO PAN · DOUBLE-TAP TO RESET'
                : rotated
                  ? 'LANDSCAPE 90° · SWIPE · PINCH'
                  : 'SWIPE · PINCH TO ZOOM'}
            </span>
            <span className="hidden sm:inline">
              {zoom > 1 ? 'DRAG TO PAN · SCROLL TO ZOOM' : 'SCROLL OR DOUBLE-CLICK · [R] ROTATE'}
            </span>
          </div>
        </div>

        {/* Compact Details & Lightbox Navigation Footer */}
        <div
          className={`flex shrink-0 flex-col justify-between border-t border-[var(--border-pcb)] bg-[var(--surface)] sm:flex-row sm:items-center ${
            rotated ? 'gap-2 px-3 py-2 sm:px-5' : 'gap-4 px-4 py-3.5 sm:px-6'
          }`}
        >
          <div className="min-w-0">
            <h3
              id="certificate-modal-title"
              className="truncate font-display text-sm font-extrabold uppercase tracking-tight text-[var(--text)] sm:text-lg"
            >
              {cert.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)]">
              <span>{cert.issuer}</span>
              <span className="text-[#1E6BFF]">·</span>
              <span>{cert.date}</span>
              {cert.metaValue && (
                <>
                  <span className="text-[#1E6BFF]">·</span>
                  <span className="break-all text-[var(--accent-bright)]">{cert.metaValue}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous certificate in popup"
              className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:bg-[#1E6BFF] hover:text-[#F8FAFC] sm:h-9 sm:w-9"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next certificate in popup"
              className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] hover:bg-[#1E6BFF] hover:text-[#F8FAFC] sm:h-9 sm:w-9"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

const CertificatesSection = ({ onModalChange }) => {
  const sectionRef = useRef(null);
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const detailRef = useRef(null);
  const activeIndexRef = useRef(0);
  const animatingRef = useRef(false);
  const compactRef = useRef(false);
  const inViewRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    onModalChange?.(modalOpen);
  }, [modalOpen, onModalChange]);

  const stepFromModal = useCallback((direction) => {
    const nextIdx = (activeIndexRef.current + direction + TOTAL) % TOTAL;
    activeIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);
  }, []);

  // Sync responsive compact offset for mobile screens
  const applyRestPoses = useCallback((idx) => {
    const compact = compactRef.current;
    CERTIFICATES.forEach((_, i) => {
      const el = cardRefs.current[i];
      if (!el) return;
      const depth = (i - idx + TOTAL) % TOTAL;
      const pose = getSlotPose(depth, compact);
      gsap.set(el, {
        x: pose.x,
        xPercent: 0,
        y: pose.y,
        scale: pose.scale,
        rotation: pose.rotate,
        opacity: pose.opacity,
        zIndex: pose.zIndex,
      });
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => {
      compactRef.current = mq.matches;
      if (!animatingRef.current) {
        applyRestPoses(activeIndexRef.current);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [applyRestPoses]);

  // Keep stacked deck aligned if user stepped through certificates inside popup modal
  useEffect(() => {
    if (!modalOpen && !animatingRef.current) {
      applyRestPoses(activeIndex);
    }
  }, [modalOpen, activeIndex, applyRestPoses]);

  // Initial scroll reveal & intersection tracking for keyboard arrows
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    const mm = gsap.matchMedia(sectionRef);
    mm.add(
      {
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop } = context.conditions;
        gsap.fromTo(
          '[data-cert-reveal]',
          { y: isDesktop ? 28 : 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isDesktop ? 0.72 : 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    );

    return () => {
      observer.disconnect();
      mm.revert();
    };
  }, []);

  const shuffle = useCallback((direction) => {
    if (animatingRef.current) return;
    animatingRef.current = true;

    const compact = compactRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const currentIdx = activeIndexRef.current;
    const nextIdx =
      direction === 1
        ? (currentIdx + 1) % TOTAL
        : (currentIdx - 1 + TOTAL) % TOTAL;

    if (reduced) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
      applyRestPoses(nextIdx);
      animatingRef.current = false;
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        activeIndexRef.current = nextIdx;
        animatingRef.current = false;
      },
    });

    // Crossfade & subtly slide right-column description in sync
    if (detailRef.current) {
      tl.to(
        detailRef.current,
        { opacity: 0, y: -8, duration: 0.14, ease: 'power2.in' },
        0
      )
        .call(() => {
          activeIndexRef.current = nextIdx;
          setActiveIndex(nextIdx);
        }, [], 0.15)
        .fromTo(
          detailRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.34, ease: 'power3.out' },
          0.17
        );
    } else {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }

    if (direction === 1) {
      // NEXT: top card arcs out left, drops to rear z-index, tucks into back of deck
      const outgoing = cardRefs.current[currentIdx];
      const rearPose = getSlotPose(TOTAL - 1, compact);

      if (outgoing) {
        tl.to(
          outgoing,
          {
            xPercent: compact ? -62 : -108,
            x: 0,
            y: compact ? -14 : -22,
            rotation: compact ? -5 : -8,
            scale: 0.95,
            opacity: 0.92,
            duration: 0.25,
            ease: 'power2.in',
          },
          0
        )
          .set(outgoing, { zIndex: rearPose.zIndex }, 0.25)
          .to(
            outgoing,
            {
              xPercent: 0,
              x: rearPose.x,
              y: rearPose.y,
              rotation: rearPose.rotate,
              scale: rearPose.scale,
              opacity: rearPose.opacity,
              duration: 0.3,
              ease: 'power3.out',
            },
            0.25
          );
      }

      // Simultaneously step all remaining cards forward 1 slot
      CERTIFICATES.forEach((_, i) => {
        if (i === currentIdx) return;
        const el = cardRefs.current[i];
        if (!el) return;
        const newDepth = (i - nextIdx + TOTAL) % TOTAL;
        const pose = getSlotPose(newDepth, compact);
        tl.to(
          el,
          {
            xPercent: 0,
            x: pose.x,
            y: pose.y,
            scale: pose.scale,
            rotation: pose.rotate,
            opacity: pose.opacity,
            zIndex: pose.zIndex,
            duration: 0.44,
            ease: 'power3.out',
          },
          0.08
        );
      });
    } else {
      // PREVIOUS: bottom card slides/arcs out from rear, promotes z-index to top, lands on front
      const incoming = cardRefs.current[nextIdx];
      const frontPose = getSlotPose(0, compact);

      if (incoming) {
        tl.set(incoming, { opacity: 0.92, zIndex: 12 }, 0)
          .to(
            incoming,
            {
              xPercent: compact ? -62 : -108,
              x: 0,
              y: compact ? -14 : -22,
              rotation: compact ? -5 : -8,
              scale: 0.95,
              opacity: 1,
              duration: 0.25,
              ease: 'power2.in',
            },
            0
          )
          .set(incoming, { zIndex: 45 }, 0.25)
          .to(
            incoming,
            {
              xPercent: 0,
              x: frontPose.x,
              y: frontPose.y,
              rotation: frontPose.rotate,
              scale: frontPose.scale,
              opacity: frontPose.opacity,
              duration: 0.3,
              ease: 'power3.out',
            },
            0.25
          )
          .set(incoming, { zIndex: frontPose.zIndex }, 0.55);
      }

      // Simultaneously shift all remaining cards back 1 slot
      CERTIFICATES.forEach((_, i) => {
        if (i === nextIdx) return;
        const el = cardRefs.current[i];
        if (!el) return;
        const newDepth = (i - nextIdx + TOTAL) % TOTAL;
        const pose = getSlotPose(newDepth, compact);
        tl.to(
          el,
          {
            xPercent: 0,
            x: pose.x,
            y: pose.y,
            scale: pose.scale,
            rotation: pose.rotate,
            opacity: pose.opacity,
            zIndex: pose.zIndex,
            duration: 0.44,
            ease: 'power3.out',
          },
          0.08
        );
      });
    }
  }, [applyRestPoses]);

  // Keyboard Left/Right arrow navigation when section is in view
  useEffect(() => {
    const onKey = (e) => {
      if (!inViewRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowRight') shuffle(1);
      else if (e.key === 'ArrowLeft') shuffle(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shuffle]);

  // Mobile-only horizontal swipe across certificate stack (preserves clean tap -> lightbox)
  const swipeNext = useCallback(() => shuffle(1), [shuffle]);
  const swipePrev = useCallback(() => shuffle(-1), [shuffle]);
  const isSwipeDisabled = useCallback(() => animatingRef.current || modalOpen, [modalOpen]);
  const handleSwipeDrag = useCallback((dx, rot) => {
    const topCard = cardRefs.current[activeIndexRef.current];
    if (!topCard) return;
    gsap.set(topCard, { x: dx, rotation: rot });
  }, []);
  const handleSwipeDragEnd = useCallback((triggered) => {
    const topCard = cardRefs.current[activeIndexRef.current];
    if (!topCard || triggered) return;
    gsap.to(topCard, { x: 0, rotation: 0, duration: 0.28, ease: 'power3.out' });
  }, []);

  const swipe = useMobileSwipe({
    onSwipeLeft: swipeNext,
    onSwipeRight: swipePrev,
    onDrag: handleSwipeDrag,
    onDragEnd: handleSwipeDragEnd,
    disabled: isSwipeDisabled,
  });

  const active = CERTIFICATES[activeIndex];
  const counterLabel = `${String(activeIndex + 1).padStart(2, '0')} OF ${String(TOTAL).padStart(2, '0')}`;

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative z-10 w-full overflow-x-clip py-[var(--space-section-y)]"
    >
      <div className="mx-auto max-w-[1440px] px-[var(--space-section-x)]">
        {/* Chapter Header */}
        <div data-cert-reveal className="mb-12 flex flex-col items-center justify-between gap-4 text-center md:items-start md:text-left lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[var(--accent-bright)] uppercase md:justify-start">
              <span className="inline-block h-px w-8 bg-[#1E6BFF]" />
              <span>04 // CREDENTIALS_VAULT</span>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-[#1E6BFF] md:hidden" />
            </div>
            <h2 className="font-display text-[clamp(1.28rem,6.3vw,1.95rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[var(--text)] sm:text-[clamp(2rem,5.4vw,4.6rem)]">
              CERTI<span className="text-[#1E6BFF]">FICATES</span>
            </h2>
          </div>

          <p className="mx-auto max-w-sm font-mono text-xs leading-relaxed text-[var(--text-muted)] md:mx-0 md:border-l md:border-[#1E6BFF]/40 md:pl-4">
            Verified trainings, national internships, workshops, and technical symposiums. Use arrows or buttons to shuffle the deck.
          </p>
        </div>

        {/* 2-Column Split Layout: Stacked Deck (left) + Active Details & Locked Controls (right) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Physical Stacked Certificate Deck */}
          <div data-cert-reveal className="lg:col-span-7">
            <div
              ref={deckRef}
              className="relative mx-auto w-full max-w-[clamp(260px,84vw,600px)] touch-pan-y pb-12 pr-9 sm:pb-16 sm:pr-14"
              {...swipe.handlers}
            >
              <div className="relative aspect-[16/11] w-full">
                {CERTIFICATES.map((cert, idx) => {
                  const isTop = idx === activeIndex;
                  const depth = (idx - activeIndex + TOTAL) % TOTAL;
                  return (
                    <div
                      key={cert.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      data-cert-card={cert.id}
                      data-active={isTop ? 'true' : 'false'}
                      data-depth={depth}
                      onClick={() => {
                        if (swipe.shouldSuppressClick()) return;
                        if (isTop && !animatingRef.current) setModalOpen(true);
                      }}
                      role={isTop ? 'button' : undefined}
                      tabIndex={isTop ? 0 : -1}
                      aria-label={isTop ? `Open ${cert.title} full-size preview` : undefined}
                      onKeyDown={(e) => {
                        if (isTop && !animatingRef.current && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          setModalOpen(true);
                        }
                      }}
                      data-cursor-label={isTop ? 'VIEW' : undefined}
                      className={`group absolute inset-0 overflow-hidden border bg-[#070A12] will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6BFF] ${
                        isTop
                          ? 'cursor-pointer border-[#1E6BFF] shadow-[0_26px_64px_-18px_rgba(30,107,255,0.5)] dark:border-[#38BDF8]'
                          : 'border-[var(--border-pcb)] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.55)]'
                      }`}
                    >
                      {/* Clean matte backdrop keeps both portrait and landscape certs uncropped */}
                      <div className="pcb-micro-grid pointer-events-none absolute inset-0 opacity-45" />
                      <ImageWithSkeleton
                        src={cert.image}
                        alt={`${cert.title} — ${cert.issuer}`}
                        loading="lazy"
                        decoding="async"
                        draggable="false"
                        fallbackLabel="CERTIFICATE UNAVAILABLE"
                        wrapperClassName="relative z-10 h-full w-full overflow-hidden"
                        className="h-full w-full select-none object-contain p-2.5 sm:p-3.5"
                      />
                      {isTop && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 inline-flex items-center gap-1 border border-[#38BDF8]/55 bg-[#05060A]/92 px-2 py-0.5 font-mono text-[8px] tracking-[0.16em] text-[#38BDF8] uppercase opacity-95 transition-opacity duration-200 sm:bottom-3 sm:right-3 sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[9px] sm:opacity-0 sm:group-hover:opacity-100"
                        >
                          <ZoomIn size={10} />
                          <span>ZOOM</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile-only Swipe Cue + Controls: directly below the certificate deck, before the description */}
            <div className="mt-2 flex flex-col items-center gap-3 lg:hidden">
              <div className="font-mono text-[10px] tracking-[0.24em] text-[var(--text-muted)]/80 uppercase md:hidden">
                ← SWIPE →
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => shuffle(-1)}
                  aria-label="Previous certificate"
                  data-cursor-label="PREV"
                  className="group inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-pcb-strong)]/60 bg-[var(--surface)] px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--text)] uppercase transition-all duration-300 hover:border-[#1E6BFF] hover:bg-[#1E6BFF] hover:text-[#F8FAFC]"
                >
                  <ChevronLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
                  <span>PREVIOUS</span>
                </button>
                <button
                  type="button"
                  onClick={() => shuffle(1)}
                  aria-label="Next certificate"
                  data-cursor-label="NEXT"
                  className="group inline-flex min-h-[44px] items-center gap-2 border border-[#1E6BFF] bg-[#1E6BFF]/10 px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--text)] uppercase transition-all duration-300 hover:bg-[#1E6BFF] hover:text-[#F8FAFC]"
                >
                  <span>NEXT</span>
                  <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>

              <div className="flex items-center gap-2" aria-hidden="true">
                {CERTIFICATES.map((c, idx) => (
                  <span
                    key={`m-${c.id}`}
                    className={`h-1.5 transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-8 bg-[#1E6BFF] shadow-[0_0_10px_rgba(30,107,255,0.75)] dark:bg-[#38BDF8]'
                        : 'w-2 bg-[var(--border-pcb-strong)] opacity-35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Strict Fixed-Height Details Slot (zero CLS when shuffling) */}
          <div data-cert-reveal className="flex min-w-0 flex-col lg:col-span-5 lg:pt-2">
            <div className="min-h-[380px] overflow-hidden sm:min-h-[340px] lg:h-[436px] lg:min-h-0 xl:h-[410px]">
              <div ref={detailRef} className="min-w-0">
                {/* Index Counter & Category Tag */}
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase">
                  <span className="border border-[#1E6BFF]/45 bg-[#1E6BFF]/10 px-2.5 py-1 text-[var(--accent-bright)]">
                    CERT // {counterLabel}
                  </span>
                  <span className="flex items-center gap-1.5 text-[var(--text-muted)]">
                    <Award size={12} className="text-[#1E6BFF]" />
                    {active.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-4 break-words font-display text-[clamp(1.02rem,4.5vw,1.25rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.025em] text-[var(--text)] sm:mt-5 sm:text-[1.75rem] lg:text-[1.68rem] xl:text-[1.95rem]">
                  {active.title}
                </h3>

                {/* Issuer & Metadata Grid */}
                <div className="mt-5 grid grid-cols-1 gap-px border border-[var(--border-pcb)] bg-[var(--border-pcb)] sm:grid-cols-2">
                  <div className="bg-[var(--bg-soft)] px-3.5 py-2.5 sm:col-span-2">
                    <div className="font-mono text-[8.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                      ISSUING ORGANIZATION
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--text)] sm:text-[13px]">
                      {active.issuer}
                    </div>
                  </div>
                  <div className="bg-[var(--bg-soft)] px-3.5 py-2.5">
                    <div className="font-mono text-[8.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                      DATE
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] font-semibold text-[var(--text)]">
                      {active.date}
                    </div>
                  </div>
                  <div className="min-w-0 bg-[var(--bg-soft)] px-3.5 py-2.5">
                    <div className="font-mono text-[8.5px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                      {active.metaLabel}
                    </div>
                    <div className="mt-0.5 break-all font-mono text-[11px] font-semibold text-[var(--accent-bright)]">
                      {active.metaValue}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {active.description}
                </p>
              </div>
            </div>

            {/* Desktop Controls Row — locked below description, never shifts across varying text */}
            <div className="mt-5 hidden border-t border-[var(--border-pcb-soft)] pt-5 lg:block">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => shuffle(-1)}
                  aria-label="Previous certificate"
                  data-cursor-label="PREV"
                  className="group inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-pcb-strong)]/60 bg-[var(--surface)] px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--text)] uppercase transition-all duration-300 hover:border-[#1E6BFF] hover:bg-[#1E6BFF] hover:text-[#F8FAFC] hover:shadow-[0_0_24px_rgba(30,107,255,0.4)]"
                >
                  <ChevronLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-0.5" />
                  <span>PREVIOUS</span>
                </button>
                <button
                  type="button"
                  onClick={() => shuffle(1)}
                  aria-label="Next certificate"
                  data-cursor-label="NEXT"
                  className="group inline-flex min-h-[44px] items-center gap-2 border border-[#1E6BFF] bg-[#1E6BFF]/10 px-5 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--text)] uppercase transition-all duration-300 hover:bg-[#1E6BFF] hover:text-[#F8FAFC] hover:shadow-[0_0_24px_rgba(30,107,255,0.45)]"
                >
                  <span>NEXT</span>
                  <ChevronRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Progress Pip Strip */}
              <div className="mt-5 flex items-center gap-2" aria-hidden="true">
                {CERTIFICATES.map((c, idx) => (
                  <span
                    key={c.id}
                    className={`h-1.5 transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-8 bg-[#1E6BFF] shadow-[0_0_10px_rgba(30,107,255,0.75)] dark:bg-[#38BDF8]'
                        : 'w-2 bg-[var(--border-pcb-strong)] opacity-35'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CertificateModal
        cert={modalOpen ? active : null}
        index={activeIndex}
        total={TOTAL}
        onClose={() => setModalOpen(false)}
        onStep={stepFromModal}
      />
    </section>
  );
};

export default CertificatesSection;
