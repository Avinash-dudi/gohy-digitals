import React from 'react';

/**
 * Industries We Serve Section (#industries) — Exact Jathin Media Parity
 * 10 industry category cards in a 5-column responsive grid.
 */
export default function IndustriesSection() {
  const industries = [
    { title: 'Healthcare', icon: 'bi-hospital' },
    { title: 'Real Estate', icon: 'bi-building' },
    { title: 'Education', icon: 'bi-mortarboard' },
    { title: 'IT Companies', icon: 'bi-laptop' },
    { title: 'Interiors', icon: 'bi-house-gear' },
    { title: 'Hotels', icon: 'bi-cup-hot' },
    { title: 'Event Management', icon: 'bi-calendar-event' },
    { title: 'Training Institutes', icon: 'bi-book' },
    { title: 'Health & Beauty', icon: 'bi-stars' }
  ];

  return (
    <section id="industries" className="py-5 py-lg-6 position-relative border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <div className="max-w-700 mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block' }}></span>
            <span className="small fw-semibold text-uppercase tracking-wider" style={{ letterSpacing: '0.12em', fontSize: '0.75rem', color: 'var(--gohy-accent)' }}>
              Industries We Serve
            </span>
          </div>
          <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
            Marketing That Works Across Every Industry
          </h2>
          <p className="text-secondary leading-relaxed mb-0">
            From healthcare and real estate to hotels, events, and education — we deliver tailored marketing, creative, and web services designed around how your industry actually wins customers.
          </p>
        </div>

        {/* 10 Industry Badges (5 Columns on Desktop) */}
        <div className="row g-3 row-cols-2 row-cols-sm-3 row-cols-lg-5">
          {industries.map((ind, idx) => (
            <div className="col" key={idx}>
              <div className="gohy-card p-4 rounded-4 text-center h-100 border d-flex flex-column align-items-center justify-content-center transition">
                <div className="feature-icon-wrapper mb-3" style={{ width: '50px', height: '50px' }}>
                  <i className={`bi ${ind.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                </div>
                <span className="fw-bold small text-white">
                  {ind.title}
                </span>
              </div>
            </div>
          ))}

          {/* 10th Card: & More */}
          <div className="col">
            <div className="h-100 p-4 rounded-4 text-center border border-dashed d-flex flex-column align-items-center justify-content-center"
                 style={{ backgroundColor: 'rgba(14, 173, 105, 0.05)', borderColor: 'var(--gohy-accent)' }}>
              <span className="h4 fw-extrabold mb-1" style={{ color: 'var(--gohy-accent)', fontFamily: 'var(--font-heading)' }}>
                &amp; more
              </span>
              <span className="extra-small text-secondary" style={{ fontSize: '0.75rem' }}>
                Don’t see yours? We work with it too.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}