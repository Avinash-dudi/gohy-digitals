import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Contact CTA Section — Jathin Media Reference
 * High-impact closing banner inviting direct consultation with live contact badges.
 */
export default function ContactCTASection({ onOpenConsultation }) {
  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="contact-cta" className="py-5 position-relative overflow-hidden">
      <div className="container py-4">
        <div className="p-4 p-md-5 rounded-4 text-center border position-relative"
             style={{
               backgroundColor: 'var(--gohy-card)',
               borderColor: 'var(--gohy-border)',
               backgroundImage: 'radial-gradient(ellipse at top, rgba(14, 173, 105, 0.12) 0%, transparent 70%)'
             }}>
          <span className="badge rounded-pill px-3 py-1 mb-3 border"
                style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
            <i className="bi bi-rocket-takeoff me-1"></i> Start Your Growth
          </span>

          <h2 className="display-5 fw-extrabold mb-3 mx-auto" style={{ fontFamily: 'var(--font-heading)', maxWidth: '780px' }}>
            Ready to Build a Marketing System That Actually Performs?
          </h2>

          <p className="text-secondary leading-relaxed mb-4 mx-auto" style={{ maxWidth: '640px', fontSize: '1.05rem' }}>
            Let's discuss your current challenges and explore how our performance marketing campaigns and conversion-focused web engineering can grow your business.
          </p>

          <div className="d-flex flex-wrap gap-3 justify-content-center mb-5">
            <Link
              to="/contact"
              className="btn btn-gohy-primary btn-lg px-4 py-3 rounded-pill fw-bold d-inline-flex align-items-center gap-2 shadow"
            >
              <span>Talk to GoHy Digitals</span>
              <i className="bi bi-arrow-right"></i>
            </Link>

            <button
              type="button"
              onClick={handleAuditClick}
              className="btn btn-gohy-outline btn-lg px-4 py-3 rounded-pill fw-semibold d-inline-flex align-items-center gap-2"
            >
              <i className="bi bi-calendar2-check"></i>
              <span>Book a Free Marketing Audit</span>
            </button>
          </div>

          {/* Quick Contact Badges */}
          <div className="d-flex flex-wrap justify-content-center gap-4 pt-4 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
            <a
              href="tel:+919618790401"
              className="text-decoration-none text-secondary d-flex align-items-center gap-2 small hover-accent"
            >
              <i className="bi bi-telephone" style={{ color: 'var(--gohy-accent)' }}></i>
              <span>+91 96187 90401</span>
            </a>

            <a
              href="mailto:contact@gohydigital.com"
              className="text-decoration-none text-secondary d-flex align-items-center gap-2 small hover-accent"
            >
              <i className="bi bi-envelope" style={{ color: 'var(--gohy-accent)' }}></i>
              <span>contact@gohydigital.com</span>
            </a>

            <a
              href="https://wa.me/919618790401?text=Hi%20GoHy%20Digitals%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="text-decoration-none text-secondary d-flex align-items-center gap-2 small hover-accent"
            >
              <i className="bi bi-whatsapp" style={{ color: '#25D366' }}></i>
              <span>Chat on WhatsApp</span>
            </a>

            <div className="text-secondary d-flex align-items-center gap-2 small">
              <i className="bi bi-geo-alt" style={{ color: 'var(--gohy-accent)' }}></i>
              <span>Hyderabad, Telangana</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
