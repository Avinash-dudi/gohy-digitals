import React from 'react';

/**
 * Why Partner Section (#why) — Exact Jathin Media Parity
 * 6 Core Principles Cards in a 3-column responsive grid.
 */
export default function WhyPartnerSection() {
  const principles = [
    {
      title: 'Strategy before spending',
      description: "We don't touch the budget until the plan is clear. Goals, audience, and offer come first — spend follows strategy."
    },
    {
      title: 'Data-backed decisions',
      description: 'Every move is grounded in numbers, not opinions. We test, measure, and let performance guide the next step.'
    },
    {
      title: 'Creative that sells',
      description: 'We build creatives designed to stop the scroll and drive action — not just look good in a portfolio.'
    },
    {
      title: 'Transparent reporting',
      description: 'Clear reports, honest insights, and a straight answer to the only question that matters: is this working?'
    },
    {
      title: 'Funnel-first thinking',
      description: 'We optimise the whole journey, not just the click — so more of the traffic you pay for actually converts.'
    },
    {
      title: 'Performance-focused execution',
      description: 'Everything we do points at measurable outcomes. No vanity metrics, just growth you can track.'
    }
  ];

  return (
    <section id="why" className="py-5 py-lg-6 position-relative border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <div className="max-w-700 mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block' }}></span>
            <span className="small fw-semibold text-uppercase tracking-wider" style={{ letterSpacing: '0.12em', fontSize: '0.75rem', color: 'var(--gohy-accent)' }}>
              Why GoHy Digitals
            </span>
          </div>
          <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
            Built for Brands That Want Clarity, Creativity, and Consistent Growth
          </h2>
        </div>

        {/* 6 Cards Grid (3 Columns) */}
        <div className="row g-4">
          {principles.map((p, idx) => (
            <div key={idx} className="col-lg-4 col-md-6">
              <div className="gohy-card h-100 p-4 p-md-5 rounded-4 border d-flex flex-column justify-content-between transition">
                <div>
                  <div className="feature-icon-wrapper mb-3" style={{ width: '44px', height: '44px' }}>
                    <i className="bi bi-check2 text-accent fs-4" style={{ color: 'var(--gohy-accent)' }}></i>
                  </div>
                  <h3 className="h5 fw-bold mb-3 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                    {p.title}
                  </h3>
                  <p className="text-secondary small mb-0 leading-relaxed">
                    {p.description}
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