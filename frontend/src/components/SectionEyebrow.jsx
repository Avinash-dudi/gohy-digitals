import React from 'react';

/**
 * Minimalist SectionEyebrow Component (Jathin Media Aesthetic)
 * Replaces heavy bordered pill boxes with an emerald hairline + glowing dot + tracked label.
 */
export default function SectionEyebrow({ label, centered = false, className = 'mb-3' }) {
  return (
    <div
      className={`d-inline-flex align-items-center gap-2 ${centered ? 'justify-content-center' : ''} ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        style={{
          width: '22px',
          height: '1px',
          backgroundColor: 'rgba(14, 173, 105, 0.6)',
          display: 'inline-block',
        }}
      />
      <span
        aria-hidden="true"
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'var(--gohy-accent)',
          display: 'inline-block',
          boxShadow: '0 0 8px var(--gohy-accent-glow)',
        }}
      />
      <span
        className="small fw-semibold text-uppercase tracking-wider"
        style={{
          letterSpacing: '0.14em',
          fontSize: '0.73rem',
          color: 'var(--gohy-accent)',
        }}
      >
        {label}
      </span>
    </div>
  );
}
