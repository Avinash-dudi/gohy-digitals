import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Reusable Footer across all pages with verified company information
 */
export default function Footer({ onOpenConsultation }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section pt-5 pb-4 mt-auto border-top gohy-footer">
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Column 1: Company Info */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="navbar-brand d-inline-flex align-items-center gap-2 mb-3">
              <span className="brand-dot"></span>
              <span className="brand-text">
                GoHy <span className="brand-accent">Digitals</span>
              </span>
            </Link>
            <p className="text-secondary small pe-lg-4 mb-3">
              Comprehensive web development services and end-to-end digital marketing solutions. From custom web platforms to full-scale digital marketing campaigns, we help businesses establish an authoritative online presence.
            </p>
            <div className="d-flex align-items-center gap-2 text-secondary small mb-2">
              <i className="bi bi-clock text-accent"></i>
              <span>Hours: 10:00 AM – 8:00 PM (Mon – Sat)</span>
            </div>
            <div className="social-links d-flex gap-2 mt-3">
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

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-uppercase fw-bold text-accent mb-3 footer-heading">Explore</h6>
            <ul className="list-unstyled footer-links small">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/digital-marketing">Digital Marketing</Link></li>
              <li><Link to="/web-services">Web Services</Link></li>
              <li><Link to="/portfolio">Our Work / Portfolio</Link></li>
              <li><Link to="/technologies">Technologies</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Web & Marketing Services */}
          <div className="col-lg-3 col-md-6 col-6">
            <h6 className="text-uppercase fw-bold text-accent mb-3 footer-heading">Our Services</h6>
            <ul className="list-unstyled footer-links small">
              <li><Link to="/services/website-development">Website Development</Link></li>
              <li><Link to="/services/ecommerce">E-commerce Solutions</Link></li>
              <li><Link to="/services/ui-ux-design">UI/UX Interface Design</Link></li>
              <li><Link to="/services/maintenance">Website Maintenance</Link></li>
              <li><Link to="/services/seo-sem">SEO & SEM Strategy</Link></li>
              <li><Link to="/services/social-media-marketing">Social Media Marketing</Link></li>
              <li><Link to="/services/ppc-advertising">PPC Advertising</Link></li>
            </ul>
          </div>

          {/* Column 4: Verified Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-uppercase fw-bold text-accent mb-3 footer-heading">Headquarters</h6>
            <div className="small text-secondary mb-3">
              <p className="mb-2">
                <i className="bi bi-geo-alt-fill text-accent me-2"></i>
                Vijetha Golden Empire, 402, Moosarambagh Rd, Opp pillar 1504, Moosarambagh, Dilsukhnagar, Hyderabad, Telangana 500036
              </p>
              <p className="mb-2">
                <i className="bi bi-telephone-fill text-accent me-2"></i>
                <a href="tel:+919618790401" className="text-secondary text-decoration-none hover-accent">
                  +91 96187 90401
                </a>
              </p>
              <p className="mb-3">
                <i className="bi bi-envelope-fill text-accent me-2"></i>
                <a href="mailto:contact@gohydigital.com" className="text-secondary text-decoration-none hover-accent">
                  contact@gohydigital.com
                </a>
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline-success btn-sm rounded-pill w-100 py-2 fw-semibold"
              onClick={onOpenConsultation}
            >
              <i className="bi bi-calendar-event me-2"></i> Book Free Consultation
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-top pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small text-secondary">
          <p className="mb-0">
            &copy; {currentYear} GoHy Digitals. All rights reserved.
          </p>
          <div className="d-flex gap-3">
            <Link to="/about" className="text-secondary text-decoration-none">About</Link>
            <Link to="/portfolio" className="text-secondary text-decoration-none">Portfolio</Link>
            <Link to="/contact" className="text-secondary text-decoration-none">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
