import { useEffect, useRef, useState } from 'react';

/**
 * Zero-latency GPU-composited custom cursor (dot + smooth trailing cobalt ring).
 * - Uses only `transform` (`translate3d`, `scale`) and `opacity` — zero layout
 *   reflow (`width`/`height`) and zero nested `backdrop-blur` repaints.
 * - Inner dot snaps 1:1 to pointer coordinates on every `pointermove`.
 * - Outer ring trails smoothly via a single lightweight `requestAnimationFrame`
 *   lerp loop that automatically idles when stationary.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touchOnly = navigator.maxTouchPoints > 0 && !fine;
    return fine && !coarse && !touchOnly && !reduced;
  });

  useEffect(() => {
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const touchOnly = navigator.maxTouchPoints > 0 && !fineMq.matches;
      setEnabled(fineMq.matches && !coarseMq.matches && !touchOnly && !motionMq.matches);
    };
    fineMq.addEventListener('change', sync);
    coarseMq.addEventListener('change', sync);
    motionMq.addEventListener('change', sync);
    return () => {
      fineMq.removeEventListener('change', sync);
      coarseMq.removeEventListener('change', sync);
      motionMq.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let visible = false;
    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let targetScale = 1;
    let ringScale = 1;
    let pressed = false;
    let currentInteractive = null;
    let currentLabel = '';
    let rafId = 0;

    const applyTransforms = () => {
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%) scale(${currentLabel ? 0 : currentInteractive ? 1.35 : 1})`;
      const effectiveScale = ringScale * (pressed ? 0.86 : 1);
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${effectiveScale})`;
    };

    const tick = () => {
      const dx = pointerX - ringX;
      const dy = pointerY - ringY;
      const ds = targetScale - ringScale;

      ringX += dx * 0.24;
      ringY += dy * 0.24;
      ringScale += ds * 0.22;

      applyTransforms();

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1 || Math.abs(ds) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        ringX = pointerX;
        ringY = pointerY;
        ringScale = targetScale;
        applyTransforms();
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const updateState = (target) => {
      if (target === currentInteractive) return;
      currentInteractive = target;

      if (target) {
        const text = target.getAttribute('data-cursor-label') || '';
        currentLabel = text;
        targetScale = text ? 2.15 : 1.42;
        ring.style.borderColor = 'rgba(56, 189, 248, 0.88)';
        ring.style.backgroundColor = text
          ? 'rgba(30, 107, 255, 0.14)'
          : 'rgba(30, 107, 255, 0.08)';
        label.textContent = text;
        label.style.opacity = text ? '1' : '0';
        // Counter-scale label so text stays sharp & constant size as ring scales up
        label.style.transform = `scale(${text ? 1 / 2.15 : 0.7})`;
      } else {
        currentLabel = '';
        targetScale = 1;
        ring.style.borderColor = 'rgba(30, 107, 255, 0.65)';
        ring.style.backgroundColor = 'rgba(30, 107, 255, 0)';
        label.style.opacity = '0';
        label.style.transform = 'scale(0.5)';
      }

      applyTransforms();
      scheduleTick();
    };

    const handleMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = pointerX;
        ringY = pointerY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      // Snap dot immediately on pointermove for zero perceptible mouse latency
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%) scale(${currentLabel ? 0 : currentInteractive ? 1.35 : 1})`;
      scheduleTick();
    };

    const handleOver = (e) => {
      const target = e.target.closest?.('a, button, [role="button"], [data-cursor]') || null;
      updateState(target);
    };

    const handleDown = () => {
      pressed = true;
      applyTransforms();
    };

    const handleUp = () => {
      pressed = false;
      applyTransforms();
    };

    const handleLeave = () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] [contain:layout_style]">
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[99999] flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#1E6BFF]/65 transition-[opacity,border-color,background-color] duration-150 will-change-transform"
        style={{ opacity: 0, transform: 'translate3d(-100px, -100px, 0)' }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-semibold tracking-[0.18em] text-[#38BDF8] uppercase transition-opacity duration-150"
          style={{ opacity: 0 }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100000] h-[5px] w-[5px] rounded-full bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.9)] transition-opacity duration-150 will-change-transform"
        style={{ opacity: 0, transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </div>
  );
};

export default CustomCursor;
