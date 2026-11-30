import React from 'react';

/**
 * 4-Step Growth Framework & Approach — Inspired by Jathin Media
 * Replaces generic marketing copy with a structured, transparent agency methodology.
 */
export default function WhyChooseUs() {
  const steps = [
    {
      num: '01',
      title: 'Audit & Analysis',
      badge: 'Discovery',
      description: 'We audit your active ad accounts, website funnel, and competitors to locate wasted spend and uncover immediate growth opportunities.',
      icon: 'bi-search'
    },
    {
      num: '02',
      title: 'Strategy & Architecture',
      badge: 'Planning',
      description: 'We design laser-targeted paid acquisition funnels, offer positioning, and modern web architectures tailored to your commercial goals.',
      icon: 'bi-diagram-3'
    },
    {
      num: '03',
      title: 'Creative & Code Launch',
      badge: 'Execution',
      description: 'We produce scroll-stopping ad creatives, hook-driven reels, and deploy fast, conversion-optimized responsive websites.',
      icon: 'bi-rocket-takeoff'
    },
    {
      num: '04',
      title: 'Optimization & Scale',
      badge: 'Continuous ROI',
      description: 'Through constant A/B testing, bid refinement, and transparent attribution reporting, we drive down CPL and scale revenue.',
      icon: 'bi-arrow-repeat'
    }
  ];

  return (
    <section id="approach" className="py-5 position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <i className="bi bi-diagram-3" style={{ color: 'var(--gohy-accent)' }}></i>
            <span className="small fw-semibold text-uppercase" style={{ letterSpacing: '0.06em', fontSize: '0.78rem' }}>
              How We Work
            </span>
          </div>

          <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Our 4-Step Growth Framework
          </h2>

          <p className="text-secondary leading-relaxed">
            A structured, disciplined approach that turns digital opportunities into sustainable, measurable revenue.
          </p>
        </div>

        {/* 4-Column Process Grid */}
        <div className="row g-4">
          {steps.map((step) => (
            <div className="col-lg-3 col-sm-6" key={step.num}>
              <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between position-relative">
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-extrabold display-6 font-monospace" style={{ color: 'var(--gohy-accent)', opacity: 0.85 }}>
                      {step.num}
                    </span>
                    <span className="badge rounded-pill px-3 py-1 small" style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-text-secondary)', border: '1px solid var(--gohy-border)' }}>
                      {step.badge}
                    </span>
                  </div>

                  <h3 className="h5 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                    {step.title}
                  </h3>

                  <p className="text-secondary small leading-relaxed mb-0">
                    {step.description}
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