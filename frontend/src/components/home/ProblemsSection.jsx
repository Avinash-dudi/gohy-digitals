import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Problems & "The Fix" Section (#problems)
 * Lightweight elevated pain-point cards paired with an uncluttered emerald strategy panel.
 */
export default function ProblemsSection({ onOpenConsultation }) {
  const problems = [
    {
      title: 'Leads coming but not converting',
      description: "You're getting enquiries, but they stall before they buy. Usually it's a mismatch between the offer, the funnel, and who you're targeting."
    },
    {
      title: 'Campaigns spending without clear ROI',
      description: "Budget goes out every month, but no one can say what it's actually returning. Spend without a system is just guesswork at scale."
    },
    {
      title: 'Creatives not stopping the scroll',
      description: 'Your ads blend in. Without a strong hook and a clear message, even perfect targeting gets ignored in a crowded feed.'
    },
    {
      title: 'Landing pages leaking conversions',
      description: 'The click is the easy part. A cluttered page or unclear offer quietly loses the visitors you already paid to bring in.'
    },
    {
      title: 'Confusing reporting',
      description: 'Dashboards full of numbers, none of them answering the only question that matters: is this working, and what do we do next?'
    },
    {
      title: 'No clear growth system',
      description: 'Results come and go with no repeatable process behind them. Growth feels random instead of predictable.'
    }
  ];

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="problems" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-bg)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-700 mb-5">
            <SectionEyebrow label="The Real Problem" />
            <h2 className="display-6 fw-extrabold mb-0" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
              Your Ads Don't Need More Budget. They Need Better Strategy.
            </h2>
          </div>
        </Reveal>

        {/* 12-Column Grid: 7 cols Problem Cards, 5 cols The Fix */}
        <div className="row g-4 align-items-stretch">
          {/* Left Column: 6 Problem Cards */}
          <div className="col-lg-7">
            <div className="row g-3 h-100">
              {problems.map((prob, idx) => (
                <div key={idx} className="col-sm-6">
                  <Reveal delay={(idx % 2) * 65} className="h-100">
                    <div className="gohy-card h-100 p-4 rounded-4 d-flex gap-3 align-items-start">
                      <span className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                            style={{ width: '36px', height: '36px', backgroundColor: 'rgba(239, 68, 68, 0.12)', color: '#ef4444' }}>
                        <i className="bi bi-x-circle fs-5"></i>
                      </span>
                      <div>
                        <h3 className="h6 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                          {prob.title}
                        </h3>
                        <p className="text-secondary small mb-0 leading-relaxed">
                          {prob.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: "The Fix" Strategy Panel */}
          <div className="col-lg-5">
            <Reveal delay={110} className="h-100">
              <div
                className="gohy-surface-panel h-100 p-4 p-md-5 rounded-4 position-relative overflow-hidden d-flex flex-column justify-content-between"
                style={{
                  background: 'linear-gradient(155deg, rgba(20, 29, 36, 0.94) 0%, rgba(14, 173, 105, 0.08) 100%)',
                }}
              >
                <div className="grid-bg position-absolute top-0 start-0 w-100 h-100 opacity-25" aria-hidden="true"></div>
                <div className="problem-glow-orb" aria-hidden="true"></div>

                <div className="position-relative z-1">
                  <SectionEyebrow label="The Fix" className="mb-3" />

                  <h3 className="h4 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.35' }}>
                    Most marketing doesn’t fail from too little spend. It fails from no system behind the spend.
                  </h3>

                  <p className="text-secondary leading-relaxed mb-4">
                    We start with strategy and funnel-first thinking — aligning your offer, audience, creative, and landing experience — so every rupee works harder and growth becomes predictable.
                  </p>
                </div>

                <div className="position-relative z-1 pt-3 d-flex flex-column flex-sm-row gap-3">
                  <button
                    type="button"
                    className="btn btn-gohy-primary rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                    onClick={handleAuditClick}
                  >
                    <span>Book a Free Marketing Audit</span>
                    <i className="bi bi-arrow-right card-arrow"></i>
                  </button>
                  <Link
                    to="/digital-marketing-services"
                    className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <span>See how we fix this</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
