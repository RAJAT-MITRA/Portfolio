import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * Reusable skeleton-backed image loader (flicker-free & GPU-safe).
 * - Dark mode: #0C101A base with subtle #1E6BFF/10 shimmer sweep.
 * - Light mode: #E2E8F0 base with subtle #0047AB/10 shimmer sweep.
 * - Detects already-cached images immediately without flashing a skeleton.
 * - Fades image in (opacity 0 -> 1 over 250ms) on load and UNMOUNTS the shimmer layer
 *   completely so zero GPU cycles remain allocated after load.
 * - Never apply to the Hero Portrait (keep eager + preloaded behind TerminalPreloader).
 */
const ImageWithSkeleton = ({
  src,
  alt,
  className = '',
  wrapperClassName = 'relative h-full w-full overflow-hidden',
  shimmerClassName = '',
  fallbackLabel = 'IMAGE UNAVAILABLE',
  loading = 'lazy',
  decoding = 'async',
  width,
  height,
  draggable,
  style,
  imageRef = null,
  onLoad,
  onError,
}) => {
  const internalRef = useRef(null);
  // Key loaded/error state by src so changing src resets cleanly without stale flashes
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [errorSrc, setErrorSrc] = useState(null);

  const isLoaded = loadedSrc === src && Boolean(src);
  const hasError = !src || errorSrc === src;

  const setRefs = (el) => {
    internalRef.current = el;
    if (typeof imageRef === 'function') imageRef(el);
  };

  useEffect(() => {
    if (!src || isLoaded || hasError) return;
    const el = internalRef.current;
    if (!el || !el.complete) return;

    const rafId = requestAnimationFrame(() => {
      if (el.naturalWidth > 0) {
        setLoadedSrc(src);
      } else {
        setErrorSrc(src);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [src, isLoaded, hasError]);

  const handleLoad = (e) => {
    setLoadedSrc(src);
    onLoad?.(e);
  };

  const handleError = (e) => {
    setErrorSrc(src);
    onError?.(e);
  };

  // Keep loaded image transform transitions crisp while ensuring exact 250ms opacity fade-in
  const mergedStyle = style?.transition
    ? {
        ...style,
        transition:
          style.transition === 'none'
            ? 'opacity 250ms ease-out'
            : style.transition.includes('opacity')
              ? style.transition
              : `${style.transition}, opacity 250ms ease-out`,
      }
    : {
        ...style,
        transition: className.includes('duration-700')
          ? 'transform 700ms cubic-bezier(0, 0, 0.2, 1), opacity 250ms ease-out'
          : className.includes('duration-300')
            ? 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 250ms ease-out'
            : 'opacity 250ms ease-out',
      };

  return (
    <div className={wrapperClassName}>
      {!isLoaded && !hasError && (
        <span
          data-skeleton="true"
          aria-hidden="true"
          className={`skeleton-shimmer pointer-events-none absolute inset-0 z-[5] overflow-hidden ${shimmerClassName}`}
        >
          <span className="skeleton-shimmer-sweep absolute inset-0 will-change-transform" />
        </span>
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={alt || fallbackLabel}
          data-image-fallback="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2 border border-[var(--border-pcb)] bg-[var(--skeleton-base)] p-3 text-center"
        >
          <ImageOff
            size={20}
            className="text-[var(--accent-bright)] opacity-70"
            aria-hidden="true"
          />
          <span className="font-mono text-[9px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
            {fallbackLabel}
          </span>
        </div>
      ) : (
        <img
          ref={setRefs}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          draggable={draggable}
          onLoad={handleLoad}
          onError={handleError}
          className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={mergedStyle}
        />
      )}
    </div>
  );
};

export default ImageWithSkeleton;
