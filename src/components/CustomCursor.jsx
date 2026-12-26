import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    let visible = false;
    let currentLabel = '';

    const setCursorState = (interactive, text = '') => {
      if (interactive) {
        gsap.to(ring, {
          width: text ? 74 : 48,
          height: text ? 74 : 48,
          borderColor: 'rgba(56, 189, 248, 0.85)',
          backgroundColor: text ? 'rgba(30, 107, 255, 0.14)' : 'rgba(30, 107, 255, 0.08)',
          duration: 0.25,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(dot, {
          scale: text ? 0 : 1.4,
          backgroundColor: '#38BDF8',
          duration: 0.2,
          overwrite: 'auto',
        });
        if (text !== currentLabel) {
          currentLabel = text;
          label.textContent = text;
        }
        gsap.to(label, {
          opacity: text ? 1 : 0,
          scale: text ? 1 : 0.7,
          duration: 0.2,
          overwrite: 'auto',
        });
      } else {
        currentLabel = '';
        gsap.to(ring, {
          width: 34,
          height: 34,
          borderColor: 'rgba(30, 107, 255, 0.65)',
          backgroundColor: 'rgba(30, 107, 255, 0)',
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: '#38BDF8',
          duration: 0.2,
          overwrite: 'auto',
        });
        gsap.to(label, {
          opacity: 0,
          scale: 0.7,
          duration: 0.18,
          overwrite: 'auto',
        });
      }
    };

    const handleMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const handleOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], [data-cursor]');
      if (target) {
        const text = target.getAttribute('data-cursor-label') || '';
        setCursorState(true, text);
      } else {
        setCursorState(false);
      }
    };

    const handleDown = () => {
      gsap.to(ring, { scale: 0.86, duration: 0.12, ease: 'power2.out' });
    };

    const handleUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: 'power2.out' });
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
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
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#1E6BFF]/65 backdrop-blur-[1px] will-change-transform"
        style={{ opacity: 0 }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-semibold tracking-[0.18em] text-[#38BDF8] uppercase opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[101] h-[5px] w-[5px] rounded-full bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.95)] will-change-transform"
        style={{ opacity: 0 }}
      />
    </>
  );
};

export default CustomCursor;
