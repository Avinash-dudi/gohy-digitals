import React from 'react';

/**
 * Capabilities Ticker Strip (#metrics) — Exact Jathin Media Parity
 * Horizontal bar with green dot dividers directly beneath hero.
 */
export default function CapabilitiesTicker() {
  const capabilities = [
    'Campaign Strategy',
    'Paid Ads Management',
    'Creative Design',
    'Growth Audits',
    'Funnel Optimisation',
    'Web Engineering'
  ];

  return (
    <section id="metrics" className="py-4 border-top border-bottom position-relative"
             style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
      <div className="container">
        <ul className="d-flex flex-wrap align-items-center justify-content-center gap-3 gap-md-4 mb-0 list-unstyled">
          {capabilities.map((item, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <li aria-hidden="true" className="d-none d-sm-inline-block">
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block', opacity: 0.7 }}></span>
                </li>
              )}
              <li className="d-flex align-items-center">
                <span className="small fw-bold text-uppercase" style={{ letterSpacing: '0.15em', fontSize: '0.75rem', color: 'var(--gohy-text-secondary)' }}>
                  {item}
                </span>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}