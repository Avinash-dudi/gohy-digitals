import React from 'react';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Free Marketing Audit CTA Section
 * Spacious elevated container with ambient emerald glow and clean hierarchy.
 */
export default function AuditCTASection({ onOpenConsultation }) {
  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  const highlights = [
    { icon: 'bi-search', text: 'Comprehensive Ad Account Review' },
    { icon: 'bi-phone', text: 'Website Funnel & Mobile UX Inspection' },
    { icon: 'bi-graph-up-arrow', text: 'Actionable Growth & Scale Roadmap' }
  ];

  return (
    <section id="audit-cta" className="py-5 position-relative overflow-hidden" style={{ backgroundColor: 'var(--gohy-bg)' }}>
      <div className="container py-4">
        <Reveal>
          <div className="gohy-surface-panel p-4 p-md-5 rounded-4 position-relative">
            <div className="problem-glow-orb" aria-hidden="true"></div>

            <div className="row align-items-center gy-4 position-relative z-1">
              <div className="col-lg-8">
                <SectionEyebrow label="Complimentary Evaluation" className="mb-3" />

                <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
                  Not Sure Why Your Marketing Isn't Scaling?{' '}
                  <span style={{ color: 'var(--gohy-accent)' }}>Start With a Free Audit.</span>
                </h2>

                <p className="text-secondary leading-relaxed mb-4" style={{ maxWidth: '620px' }}>
                  We'll review your current ad campaigns, landing page conversion rates, and digital footprint — and show you where the leaks are, with zero obligation.
                </p>

                <div className="d-flex flex-wrap gap-3 gap-md-4">
                  {highlights.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center gap-2 small text-secondary">
                      <i className={`bi ${item.icon}`} style={{ color: 'var(--gohy-accent)' }}></i>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-4 text-lg-end">
                <button
                  type="button"
                  onClick={handleAuditClick}
                  className="btn btn-gohy-primary btn-lg px-4 py-3 rounded-pill fw-bold d-inline-flex align-items-center gap-2 shadow"
                >
                  <span>Book a Free Marketing Audit</span>
                  <i className="bi bi-arrow-right card-arrow"></i>
                </button>
                <div className="small text-secondary mt-3">
                  <i className="bi bi-shield-check me-1" style={{ color: 'var(--gohy-accent)' }}></i>
                  100% Free &bull; No Obligation &bull; 48hr Turnaround
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
