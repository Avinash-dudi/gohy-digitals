import React from 'react';

/**
 * Free Marketing Audit CTA Section — Jathin Media Reference
 * Prominent dark container with subtle emerald glow, diagnostic highlights,
 * and immediate conversion trigger.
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
    <section id="audit-cta" className="py-5 position-relative overflow-hidden">
      <div className="container py-4">
        <div className="p-4 p-md-5 rounded-4 position-relative border"
             style={{
               backgroundColor: 'var(--gohy-card)',
               borderColor: 'var(--gohy-border)',
               boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
             }}>
          {/* Subtle Accent Glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '250px',
              height: '250px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(14, 173, 105, 0.15) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}
          />

          <div className="row align-items-center gy-4">
            <div className="col-lg-8">
              <span className="badge rounded-pill px-3 py-1 mb-3 border"
                    style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
                <i className="bi bi-patch-check me-1"></i> Complimentary Evaluation
              </span>

              <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: 1.2 }}>
                Not Sure Why Your Marketing Isn't Scaling?{' '}
                <span style={{ color: 'var(--gohy-accent)' }}>Start With a Free Audit.</span>
              </h2>

              <p className="text-secondary leading-relaxed mb-4" style={{ maxWidth: '640px' }}>
                We'll review your current ad campaigns, landing page conversion rates, and digital footprint — and show you where the leaks are, with zero obligation.
              </p>

              <div className="d-flex flex-wrap gap-3">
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
                <i className="bi bi-arrow-right"></i>
              </button>
              <div className="small text-secondary mt-2">
                <i className="bi bi-shield-check me-1" style={{ color: 'var(--gohy-accent)' }}></i>
                100% Free &bull; No Obligation &bull; 48hr Turnaround
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
