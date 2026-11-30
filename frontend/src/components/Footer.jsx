import React, { useState } from 'react';
import { Link } from 'react-router-dom';

/**
 * Modern Agency Footer — Jathin Media Reference Architecture
 * - Top Newsletter Area ("Marketing insights, no fluff.")
 * - Exact 5-Column Structure
 * - Verified Hyderabad office address, official contacts, and social links
 * - Copyright and legal links
 */
export default function Footer({ onOpenConsultation }) {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null); // 'subscribed' | 'error' | null

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!newsletterEmail || !emailRegex.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    // Handle newsletter subscription: open mailto or record state without fake backend status
    setNewsletterStatus('subscribed');
  };

  return (
    <footer className="footer-section pt-5 pb-4 mt-auto border-top gohy-footer" style={{ backgroundColor: 'var(--gohy-bg)', borderColor: 'var(--gohy-border)' }}>
      <div className="container">
        {/* 1. Top Newsletter Area */}
        <div className="p-4 p-md-5 rounded-4 mb-5 border position-relative overflow-hidden"
             style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <span className="badge rounded-pill px-3 py-1 mb-2 border"
                    style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
                <i className="bi bi-envelope-paper me-1"></i> Industry Intelligence
              </span>
              <h3 className="h3 fw-extrabold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                Marketing insights, no fluff.
              </h3>
              <p className="text-secondary small mb-0 leading-relaxed" style={{ maxWidth: '520px' }}>
                Occasional breakdowns of performance ad campaigns, landing page teardowns, and web engineering optimizations that actually drive revenue.
              </p>
            </div>

            <div className="col-lg-6">
              {newsletterStatus === 'subscribed' ? (
                <div className="p-3 rounded-3 border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-accent)' }}>
                  <div className="d-flex flex-column gap-2 small">
                    <div className="d-flex align-items-center gap-2">
                      <i className="bi bi-info-circle-fill" style={{ color: 'var(--gohy-accent)' }}></i>
                      <span className="fw-semibold text-white">Thank you for your interest!</span>
                    </div>
                    <p className="text-secondary small mb-0">
                      Our newsletter service is currently in beta. To connect with our team directly, reach out at{' '}
                      <a href="mailto:contact@gohydigital.com" className="text-decoration-none" style={{ color: 'var(--gohy-accent)' }}>
                        contact@gohydigital.com
                      </a>{' '}
                      or message us on WhatsApp.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="d-flex flex-column flex-sm-row gap-2">
                  <div className="flex-grow-1">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus === 'error') setNewsletterStatus(null);
                      }}
                      placeholder="Enter your business email..."
                      className="form-control rounded-pill px-4 py-3 bg-dark text-white border"
                      style={{ borderColor: newsletterStatus === 'error' ? '#ef4444' : 'var(--gohy-border)' }}
                      aria-label="Email address for newsletter"
                    />
                    {newsletterStatus === 'error' && (
                      <span className="text-danger small ps-3 mt-1 d-block">
                        Please enter a valid business email address.
                      </span>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-gohy-primary rounded-pill px-4 py-3 fw-bold text-nowrap d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <span>Subscribe</span>
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 2. 5-Column Navigation Grid */}
        <div className="row g-4 mb-5">
          {/* Column 1: Brand & Tagline */}
          <div className="col-lg-3 col-md-6">
            <Link to="/" className="navbar-brand d-inline-flex align-items-center gap-2 mb-3">
              <span className="brand-dot"></span>
              <span className="brand-text">
                GoHy <span className="brand-accent">Digitals</span>
              </span>
            </Link>
            <p className="text-secondary small pe-lg-3 mb-3 leading-relaxed">
              Performance marketing, high-converting websites, and end-to-end digital acquisition funnels built for ambitious businesses in Hyderabad and worldwide.
            </p>
            <div className="d-flex align-items-center gap-2 text-secondary small mb-3">
              <i className="bi bi-clock" style={{ color: 'var(--gohy-accent)' }}></i>
              <span>Mon &ndash; Sat: 10:00 AM &ndash; 8:00 PM</span>
            </div>
            <div className="social-links d-flex gap-2">
              <a
                href="https://www.linkedin.com/company/gohydigital/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a
                href="https://www.instagram.com/gohydigital/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61567226187946"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://wa.me/919618790401"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="WhatsApp"
              >
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Digital Marketing Services */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-uppercase fw-bold mb-3 footer-heading" style={{ color: 'var(--gohy-accent)', fontSize: '0.82rem', letterSpacing: '0.06em' }}>
              Digital Marketing
            </h6>
            <ul className="list-unstyled footer-links small">
              <li className="mb-2"><Link to="/digital-marketing-services#meta-ads" className="text-secondary text-decoration-none hover-accent">Meta Ads</Link></li>
              <li className="mb-2"><Link to="/digital-marketing-services#google-ads" className="text-secondary text-decoration-none hover-accent">Google Ads</Link></li>
              <li className="mb-2"><Link to="/digital-marketing-services#performance-marketing" className="text-secondary text-decoration-none hover-accent">Performance Marketing</Link></li>
              <li className="mb-2"><Link to="/digital-marketing-services#digital-marketing-audits" className="text-secondary text-decoration-none hover-accent">Marketing Audits</Link></li>
              <li className="mb-2"><Link to="/digital-marketing-services#social-media-marketing" className="text-secondary text-decoration-none hover-accent">Social Media</Link></li>
              <li className="mb-2"><Link to="/digital-marketing-services#reel-video-creation" className="text-secondary text-decoration-none hover-accent">Reel Video Creation</Link></li>
            </ul>
          </div>

          {/* Column 3: Web Services */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-uppercase fw-bold mb-3 footer-heading" style={{ color: 'var(--gohy-accent)', fontSize: '0.82rem', letterSpacing: '0.06em' }}>
              Web Services
            </h6>
            <ul className="list-unstyled footer-links small">
              <li className="mb-2"><Link to="/web-services#web-development" className="text-secondary text-decoration-none hover-accent">Website Development</Link></li>
              <li className="mb-2"><Link to="/web-services#web-design" className="text-secondary text-decoration-none hover-accent">UI/UX & Web Design</Link></li>
              <li className="mb-2"><Link to="/web-services#landing-pages" className="text-secondary text-decoration-none hover-accent">Landing Pages</Link></li>
              <li className="mb-2"><Link to="/web-services#ecommerce-development" className="text-secondary text-decoration-none hover-accent">E-commerce Stores</Link></li>
              <li className="mb-2"><Link to="/web-services#web-applications" className="text-secondary text-decoration-none hover-accent">Web Applications</Link></li>
              <li className="mb-2"><Link to="/web-services#seo-optimization" className="text-secondary text-decoration-none hover-accent">SEO & Optimization</Link></li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-uppercase fw-bold mb-3 footer-heading" style={{ color: 'var(--gohy-accent)', fontSize: '0.82rem', letterSpacing: '0.06em' }}>
              Navigation
            </h6>
            <ul className="list-unstyled footer-links small">
              <li className="mb-2"><Link to="/" className="text-secondary text-decoration-none hover-accent">Home</Link></li>
              <li className="mb-2"><Link to="/about" className="text-secondary text-decoration-none hover-accent">About Us</Link></li>
              <li className="mb-2"><Link to="/digital-marketing-services" className="text-secondary text-decoration-none hover-accent">All Marketing</Link></li>
              <li className="mb-2"><Link to="/web-services" className="text-secondary text-decoration-none hover-accent">All Web Services</Link></li>
              <li className="mb-2"><Link to="/portfolio" className="text-secondary text-decoration-none hover-accent">Our Work</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-secondary text-decoration-none hover-accent">Contact</Link></li>
            </ul>
          </div>

          {/* Column 5: Hyderabad HQ & Consultation */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-uppercase fw-bold mb-3 footer-heading" style={{ color: 'var(--gohy-accent)', fontSize: '0.82rem', letterSpacing: '0.06em' }}>
              Hyderabad Office
            </h6>
            <div className="small text-secondary mb-3 leading-relaxed">
              <p className="mb-2">
                <i className="bi bi-geo-alt-fill me-2" style={{ color: 'var(--gohy-accent)' }}></i>
                Vijetha Golden Empire, 402, Moosarambagh Road, Opposite Pillar 1504, Moosarambagh, Dilsukhnagar, Hyderabad, Telangana 500036
              </p>
              <p className="mb-2">
                <i className="bi bi-telephone-fill me-2" style={{ color: 'var(--gohy-accent)' }}></i>
                <a href="tel:+919618790401" className="text-secondary text-decoration-none hover-accent">
                  +91 96187 90401
                </a>
              </p>
              <p className="mb-3">
                <i className="bi bi-envelope-fill me-2" style={{ color: 'var(--gohy-accent)' }}></i>
                <a href="mailto:contact@gohydigital.com" className="text-secondary text-decoration-none hover-accent">
                  contact@gohydigital.com
                </a>
              </p>
            </div>
            <button
              type="button"
              className="btn btn-gohy-primary btn-sm rounded-pill w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
              onClick={handleAuditClick}
            >
              <i className="bi bi-calendar2-check"></i>
              <span>Book a Free Marketing Audit</span>
            </button>
          </div>
        </div>

        {/* 3. Bottom Legal & Copyright Bar */}
        <div className="border-top pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-secondary" style={{ borderColor: 'var(--gohy-border)' }}>
          <p className="mb-0">
            &copy; {currentYear} GoHy Digitals. All rights reserved.
          </p>
          <div className="d-flex gap-3">
            <Link to="/about" className="text-secondary text-decoration-none hover-accent">About</Link>
            <Link to="/portfolio" className="text-secondary text-decoration-none hover-accent">Our Work</Link>
            <Link to="/contact" className="text-secondary text-decoration-none hover-accent">Contact</Link>
            <a
              href="https://wa.me/919618790401?text=Hi%20GoHy%20Digitals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary text-decoration-none hover-accent"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
