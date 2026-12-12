import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Reveal Wrapper Component
 * Applies subtle fade-and-rise entrance motion when entering the viewport.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  style = {},
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`gohy-reveal gohy-reveal-${variant} ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
