import { useState, useEffect, useRef, RefObject } from 'react';

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

/**
 * Observes whether a DOM element is in the viewport.
 * Useful for lazy loading, infinite scroll triggers, and scroll-based animations.
 *
 * @param options - Standard IntersectionObserver options plus `freezeOnceVisible`
 *                  which stops observing after the element first becomes visible.
 *
 * @example
 * const { ref, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });
 * <div ref={ref}>{isIntersecting ? 'Visible!' : 'Hidden'}</div>
 */
export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): { ref: RefObject<HTMLDivElement>; isIntersecting: boolean } {
  const { threshold = 0, root = null, rootMargin = '0%', freezeOnceVisible = false } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (freezeOnceVisible && isIntersecting) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold, root, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, root, rootMargin, freezeOnceVisible, isIntersecting]);

  return { ref, isIntersecting };
}
