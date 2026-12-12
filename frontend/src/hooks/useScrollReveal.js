import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver hook for smooth, GPU-friendly scroll-entrance animations.
 * Keeps elements in the DOM at all times, reveals immediately if scrolled past or into view,
 * and respects prefers-reduced-motion.
 */
export function useScrollReveal(options = {}) {
  const { threshold = 0.06, rootMargin = '0px 0px -24px 0px', triggerOnce = true } = options;
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;

    const checkPosition = () => {
      const rect = node.getBoundingClientRect();
      // Reveal if in viewport OR already scrolled past above the viewport (rapid scroll/End key)
      if (rect.top < window.innerHeight * 0.96) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setIsVisible(true);
            if (triggerOnce) {
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    const onScroll = () => {
      if (checkPosition() && triggerOnce) {
        observer.unobserve(node);
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [threshold, rootMargin, triggerOnce, isVisible]);

  return [ref, isVisible];
}
