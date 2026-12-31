import { useCallback, useEffect, useRef } from 'react';

const AXIS_LOCK_PX = 10;
const SWIPE_THRESHOLD_PX = 45;
const MAX_DRAG_PX = 120;

const isMobileSwipeDevice = () =>
  typeof window !== 'undefined' &&
  (window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches);

/**
 * Lightweight horizontal touch-swipe hook strictly for mobile/touch (< 768px or pointer: coarse).
 * Pairs with `touch-action: pan-y` on the container so vertical page scrolling stays native.
 */
export function useMobileSwipe({ onSwipeLeft, onSwipeRight, onDrag, onDragEnd, disabled } = {}) {
  const gestureRef = useRef({
    active: false,
    axis: null,
    startX: 0,
    startY: 0,
    dx: 0,
    dy: 0,
  });
  const suppressClickRef = useRef(false);
  const clearTimerRef = useRef(null);

  const scheduleSuppressClear = useCallback(() => {
    clearTimeout(clearTimerRef.current);
    clearTimerRef.current = setTimeout(() => {
      suppressClickRef.current = false;
    }, 350);
  }, []);

  const onTouchStart = useCallback(
    (e) => {
      clearTimeout(clearTimerRef.current);
      suppressClickRef.current = false;

      if (!isMobileSwipeDevice() || disabled?.() || e.touches.length !== 1) {
        gestureRef.current.active = false;
        return;
      }

      const t = e.touches[0];
      gestureRef.current = {
        active: true,
        axis: null,
        startX: t.clientX,
        startY: t.clientY,
        dx: 0,
        dy: 0,
      };
    },
    [disabled]
  );

  const onTouchMove = useCallback(
    (e) => {
      const g = gestureRef.current;
      if (!g.active || e.touches.length !== 1) return;

      const t = e.touches[0];
      const dx = t.clientX - g.startX;
      const dy = t.clientY - g.startY;
      g.dx = dx;
      g.dy = dy;

      if (g.axis === null) {
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);
        if (absX > absY && absX > AXIS_LOCK_PX) {
          g.axis = 'x';
        } else if (absY >= absX && absY > AXIS_LOCK_PX) {
          g.axis = 'y';
          return;
        } else {
          return;
        }
      }

      if (g.axis !== 'x') return;

      const clampedDx = Math.max(-MAX_DRAG_PX, Math.min(MAX_DRAG_PX, dx));
      onDrag?.(clampedDx, clampedDx * 0.03);
    },
    [onDrag]
  );

  const finishGesture = useCallback(
    (cancelled) => {
      const g = gestureRef.current;
      if (!g.active) return;

      const { axis, dx, dy } = g;
      g.active = false;
      g.axis = null;

      // Suppress trailing click/tap unless touch stayed within clean-tap tolerance (< 10px)
      if (Math.abs(dx) >= AXIS_LOCK_PX || Math.abs(dy) >= AXIS_LOCK_PX) {
        suppressClickRef.current = true;
        scheduleSuppressClear();
      }

      if (!cancelled && axis === 'x' && Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
        onDragEnd?.(true, dx);
        if (dx < 0) onSwipeLeft?.();
        else onSwipeRight?.();
      } else if (axis === 'x') {
        onDragEnd?.(false, dx);
      }
    },
    [onDragEnd, onSwipeLeft, onSwipeRight, scheduleSuppressClear]
  );

  const onTouchEnd = useCallback(() => finishGesture(false), [finishGesture]);
  const onTouchCancel = useCallback(() => finishGesture(true), [finishGesture]);

  const shouldSuppressClick = useCallback(() => suppressClickRef.current, []);

  useEffect(() => () => clearTimeout(clearTimerRef.current), []);

  return {
    handlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel,
    },
    shouldSuppressClick,
  };
}
