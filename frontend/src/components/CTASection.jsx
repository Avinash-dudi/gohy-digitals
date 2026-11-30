import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Modern Agency CTA Banner — Inspired by Jathin Media
 * Prominently presents "Book a Free Audit" and "Discuss Your Project"
 */
export default function CTASection({ onOpenConsultation, title, subtitle }) {
  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section className="cta-banner-section py-5 my-4">
      <div className="container">
        <div className="p-4 p-md-5 rounded-4 text-center position-relative overflow-hidden border shadow-lg"
             style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
          <div className="position-relative z-1 py-3">
            <span className="badge rounded-pill px-3 py-2 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-rocket-takeoff me-2"></i> Ready To Accelerate Your Growth?
            </span>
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
      </div>
    </section>
  );
}