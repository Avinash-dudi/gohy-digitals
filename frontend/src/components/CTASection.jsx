import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable CTA Banner Section across all pages
 */
export default function CTASection({ onOpenConsultation, title, subtitle }) {
  return (
    <section className="cta-banner-section py-5 my-5">
      <div className="container">
        <div className="cta-card p-4 p-md-5 rounded-4 text-center position-relative overflow-hidden">
          <div className="position-relative z-1">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-rocket-takeoff me-1"></i> Ready To Transform Your Business?
            </span>
            <h2 className="display-6 fw-bold mb-3">
              {title || "Let's Build Something Exceptional Together"}
            </h2>
            <p className="text-secondary max-w-650 mx-auto mb-4">
              {subtitle || "From high-performance web applications to ROI-driven digital marketing campaigns, GoHy Digitals is your dedicated digital growth partner."}
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <button
                type="button"
                className="btn btn-gohy-primary px-4 py-3 rounded-pill fw-semibold shadow-sm"
                onClick={onOpenConsultation}
              >
                <i className="bi bi-calendar2-check me-2"></i> Get Free Consultation
              </button>
              <Link
                to="/contact"
                className="btn btn-gohy-outline px-4 py-3 rounded-pill fw-semibold"
              >
                <i className="bi bi-envelope me-2"></i> Contact Us
              </Link>
            </div>
          </div>
          <div className="cta-glow-bg" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
}
