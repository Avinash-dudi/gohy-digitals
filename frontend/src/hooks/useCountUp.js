import { useEffect, useState } from 'react';

/**
 * Smooth easeOutCubic numerical count-up hook.
 * Triggers once `isActive` becomes true, respects prefers-reduced-motion,
 * and cleans up requestAnimationFrame on unmount.
 */
export function useCountUp(target, isActive, duration = 1200, decimals = 0) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [value, setValue] = useState(() => (prefersReduced ? target : 0));

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    if (!isActive) return;

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(Math.max(elapsed / duration, 0), 1);
      // Cubic ease-out for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      setValue(Number(current.toFixed(decimals)));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, isActive, duration, decimals, prefersReduced]);

  return value;
}
