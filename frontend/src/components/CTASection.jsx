import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';

/**
 * Modern Agency CTA Banner
 * Spacious elevated surface with ambient emerald glow and direct conversion actions.
 */
export default function CTASection({ onOpenConsultation, title, subtitle }) {
  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section className="cta-banner-section py-5 my-3">
      <div className="container">
        <Reveal>
          <div className="gohy-surface-panel p-4 p-md-5 rounded-4 text-center position-relative overflow-hidden">
            <div className="position-relative z-1 py-3">
              <SectionEyebrow label="Ready To Accelerate Your Growth?" centered className="mb-3" />
              <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {title || "Let's Build Better Campaigns and Higher-Converting Websites"}
              </h2>
              <p className="text-secondary mx-auto mb-4 leading-relaxed" style={{ maxWidth: '640px', fontSize: '1.05rem' }}>
                {subtitle || "Schedule a free digital marketing and website audit with GoHy Digitals. We'll identify campaign bottlenecks, review your ad structure, and provide actionable recommendations for growth."}
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <button
                  type="button"
                  className="btn btn-gohy-primary btn-lg px-4 py-3 rounded-pill fw-bold shadow-sm d-inline-flex align-items-center gap-2"
                  onClick={handleAuditClick}
                >
                  <i className="bi bi-calendar2-check"></i>
                  <span>Book a Free Marketing Audit</span>
                </button>
                <Link
                  to="/contact"
                  className="btn btn-gohy-outline btn-lg px-4 py-3 rounded-pill fw-semibold d-inline-flex align-items-center gap-2"
                >
                  <i className="bi bi-envelope"></i>
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </div>
            <div className="cta-glow-bg" aria-hidden="true" style={{ background: 'radial-gradient(circle at 50% 50%, var(--gohy-accent-glow) 0%, transparent 70%)', opacity: 0.25 }}></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
