import React from 'react';

/**
 * Selected Results / Work Section (#work) — Exact Jathin Media Parity
 * Presents 3 strategic case scenarios with Challenge / Solution / Result metrics.
 */
export default function HomeWorkSection({ onOpenConsultation }) {
  const caseStudies = [
    {
      category: 'Lead Acquisition Framework',
      title: 'Local Business Lead Generation Strategy',
      challenge: 'Low-quality or unqualified inquiries',
      solution: 'Funnel restructuring, audience qualifying & Meta Ads',
      result: 'Improved lead qualification and cost efficiency',
      outcomes: ['Lower cost per lead', 'Higher inquiry qualification']
    },
    {
      category: 'Search Intent Framework',
      title: 'Google Ads Search & Intent Strategy',
      challenge: 'High cost per conversion from broad keywords',
      solution: 'Negative keyword cleanup & high-converting landing pages',
      result: 'Enhanced ad relevance and budget efficiency',
      outcomes: ['Lower cost per acquisition', 'Higher click-through rate']
    },
    {
      category: 'Creative Production Framework',
      title: 'Creative Refresh & Ad Engagement System',
      challenge: 'Ad fatigue and low user engagement',
      solution: 'Hook-first short-form video & responsive design assets',
      result: 'Higher CTR and sustained brand engagement',
      outcomes: ['Higher click-through rate', 'Stronger audience retention']
    }
  ];

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="work" className="py-5 py-lg-6 position-relative border-top" style={{ backgroundColor: 'var(--gohy-bg)', borderColor: 'var(--gohy-border)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <div className="max-w-700 mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block' }}></span>
            <span className="small fw-semibold text-uppercase tracking-wider" style={{ letterSpacing: '0.12em', fontSize: '0.75rem', color: 'var(--gohy-accent)' }}>
              Agency Approach & Capabilities
            </span>
          </div>
          <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
            Structured Solutions. Measurable Focus.
          </h2>
          <p className="text-secondary leading-relaxed mb-0">
            An overview of the core commercial challenges we solve and how our marketing and web frameworks are structured to drive business performance.
          </p>
        </div>

        {/* 3 Strategy Outcome Cards */}
        <div className="row g-4">
          {caseStudies.map((item, idx) => (
            <div key={idx} className="col-lg-4 col-md-6">
              <div className="gohy-card h-100 p-4 p-md-5 rounded-4 border d-flex flex-column justify-content-between">
                <div>
                  <span className="small fw-bold text-uppercase tracking-wider" style={{ letterSpacing: '0.1em', fontSize: '0.75rem', color: 'var(--gohy-accent)' }}>
                    {item.category}
                  </span>
                  <h3 className="h5 fw-bold mt-2 mb-4 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                    {item.title}
                  </h3>

                  {/* Challenge / Solution / Result Grid */}
                  <div className="space-y-3 pt-3 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
                    <div className="d-flex gap-3 mb-2 small">
                      <span className="fw-bold text-uppercase" style={{ width: '80px', flexShrink: 0, color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>Challenge</span>
                      <span className="text-secondary">{item.challenge}</span>
                    </div>
                    <div className="d-flex gap-3 mb-2 small">
                      <span className="fw-bold text-uppercase" style={{ width: '80px', flexShrink: 0, color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>Solution</span>
                      <span className="text-secondary">{item.solution}</span>
                    </div>
                    <div className="d-flex gap-3 mb-4 small">
                      <span className="fw-bold text-uppercase" style={{ width: '80px', flexShrink: 0, color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>Result</span>
                      <span className="text-secondary">{item.result}</span>
                    </div>
                  </div>
                </div>

                {/* Outcome Badges */}
                <div className="pt-3 border-top d-flex flex-wrap gap-2" style={{ borderColor: 'var(--gohy-border)' }}>
                  {item.outcomes.map((outcome, oIdx) => (
                    <span key={oIdx} className="badge rounded-pill px-3 py-2 small d-inline-flex align-items-center gap-1"
                          style={{ backgroundColor: 'rgba(14, 173, 105, 0.1)', color: 'var(--gohy-accent)', border: '1px solid rgba(14, 173, 105, 0.2)' }}>
                      <i className="bi bi-graph-up-arrow"></i>
                      <span>{outcome}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-5">
          <button
            type="button"
            className="btn btn-gohy-outline rounded-pill px-5 py-3 fw-bold d-inline-flex align-items-center gap-2"
            onClick={handleAuditClick}
          >
            <span>Request a proposal</span>
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </section>
  );
}