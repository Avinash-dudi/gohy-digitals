import React from 'react';

/**
 * Agency Commitments & Strategic Standards — Inspired by Jathin Media
 * Replaces fabricated numbers with genuine operational commitments and technical benchmarks.
 */
export default function Statistics() {
  const commitments = [
    {
      id: 1,
      title: 'Strategy First',
      badge: 'Intent Driven',
      description: 'Zero ad waste. We conduct exhaustive market research before launching a single campaign.',
      icon: 'bi-bullseye'
    },
    {
      id: 2,
      title: 'Technical Excellence',
      badge: 'Lighthouse 95+',
      description: 'Websites engineered for fast loading speeds, seamless responsiveness, and search visibility.',
      icon: 'bi-speedometer2'
    },
    {
      id: 3,
      title: 'Attribution & Transparency',
      badge: 'Real-time ROI',
      description: 'Comprehensive GA4 and conversion tagging so you know exact cost per acquisition.',
      icon: 'bi-graph-up-arrow'
    },
    {
      id: 4,
      title: '100% Client Ownership',
      badge: 'No Lock-in',
      description: 'You own your ad accounts, codebase, domain, and creative assets directly from day one.',
      icon: 'bi-shield-check'
    }
  ];

  return (
    <section className="py-5 position-relative border-top border-bottom" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
      <div className="container py-2">
        <div className="row g-4">
          {commitments.map((item) => (
            <div className="col-lg-3 col-sm-6" key={item.id}>
              <div className="p-4 rounded-4 h-100 d-flex flex-column justify-content-between"
                   style={{ backgroundColor: 'var(--gohy-card)', border: '1px solid var(--gohy-border)' }}>
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="feature-icon-wrapper" style={{ width: '44px', height: '44px' }}>
                      <i className={`bi ${item.icon} fs-5`} style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <span className="badge rounded-pill px-2 py-1 small" style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>
                      {item.badge}
                    </span>
                  </div>
                  <h4 className="h6 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                    {item.title}
                  </h4>
                  <p className="text-secondary small mb-0 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}