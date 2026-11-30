import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

/**
 * Modern Agency Navbar — Jathin Media Reference Architecture
 * Features sticky blur backdrop, comprehensive service dropdowns (10 Marketing + 8 Web),
 * active link indicators, theme toggle, and prominent "Book Free Audit" CTA.
 */
export default function Navbar({ theme, toggleTheme, onOpenConsultation }) {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const location = useLocation();

  const toggleNavbar = () => {
    setIsNavCollapsed(!isNavCollapsed);
  };

  const closeNav = () => {
    setIsNavCollapsed(true);
    if (typeof document !== 'undefined') {
      const openDropdowns = document.querySelectorAll('.dropdown-menu.show');
      openDropdowns.forEach((menu) => menu.classList.remove('show'));
      const openToggles = document.querySelectorAll('.dropdown-toggle[aria-expanded="true"]');
      openToggles.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    }
  };

  // Close dropdowns and collapse menu on route change
  useEffect(() => {
    closeNav();
  }, [location.pathname]);

  const isDark = theme === 'dark';
  const toggleLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  const handleAuditClick = (e) => {
    closeNav();
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  const isMarketingActive =
    location.pathname.includes('digital-marketing') ||
    location.pathname.includes('seo-sem') ||
    location.pathname.includes('social-media') ||
    location.pathname.includes('ppc');

  const isWebActive =
    location.pathname.includes('web-services') ||
    location.pathname.includes('website-development') ||
    location.pathname.includes('ecommerce') ||
    location.pathname.includes('ui-ux') ||
    location.pathname.includes('maintenance');

  return (
    <header className="header-wrapper">
      <nav className="navbar navbar-expand-lg fixed-top gohy-navbar py-3" aria-label="Main Navigation">
        <div className="container">
          {/* Brand Logo */}
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/" onClick={closeNav}>
            <span className="brand-dot"></span>
            <span className="brand-text">
              GoHy <span className="brand-accent">Digitals</span>
            </span>
          </Link>

          {/* Mobile Header Controls (Theme Toggle + Hamburger) */}
          <div className="d-flex align-items-center gap-2 d-lg-none">
            <button
              type="button"
              className="btn btn-theme-toggle"
              onClick={toggleTheme}
              aria-label={toggleLabel}
              title={toggleLabel}
            >
              <i className={`bi ${isDark ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill'}`}></i>
            </button>
            <button
              className="navbar-toggler custom-toggler text-light"
              type="button"
              onClick={toggleNavbar}
              aria-controls="navbarContent"
              aria-expanded={!isNavCollapsed}
              aria-label="Toggle navigation"
            >
              <i className={`bi ${isNavCollapsed ? 'bi-list' : 'bi-x-lg'} fs-4 text-light`}></i>
            </button>
          </div>

          {/* Navbar Links & Actions */}
          <div className={`collapse navbar-collapse ${!isNavCollapsed ? 'show' : ''}`} id="navbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
              {/* 1. Home */}
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/"
                  end
                  onClick={closeNav}
                >
                  Home
                </NavLink>
              </li>

              {/* 2. About */}
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/about"
                  onClick={closeNav}
                >
                  About
                </NavLink>
              </li>

              {/* 3. Digital Marketing Services (10 Services Dropdown) */}
              <li className="nav-item dropdown">
                <a
                  className={`nav-link custom-nav-link dropdown-toggle ${isMarketingActive ? 'active' : ''}`}
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Digital Marketing Services
                </a>
                <ul className="dropdown-menu gohy-dropdown-menu shadow-lg">
                  <li>
                    <NavLink className="dropdown-item fw-semibold" to="/digital-marketing-services" onClick={closeNav}>
                      <i className="bi bi-grid-fill me-2 text-accent"></i> All 10 Marketing Services
                    </NavLink>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#meta-ads" onClick={closeNav}>
                      <i className="bi bi-facebook me-2 text-accent"></i> Meta Ads
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#google-ads" onClick={closeNav}>
                      <i className="bi bi-google me-2 text-accent"></i> Google Ads
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#performance-marketing" onClick={closeNav}>
                      <i className="bi bi-graph-up-arrow me-2 text-accent"></i> Performance Marketing
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#digital-marketing-audits" onClick={closeNav}>
                      <i className="bi bi-search me-2 text-accent"></i> Digital Marketing Audits
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#social-media-marketing" onClick={closeNav}>
                      <i className="bi bi-instagram me-2 text-accent"></i> Social Media Marketing
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#reel-video-creation" onClick={closeNav}>
                      <i className="bi bi-camera-video me-2 text-accent"></i> Reel Video Creation
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#grow-your-followers" onClick={closeNav}>
                      <i className="bi bi-people-fill me-2 text-accent"></i> Grow Your Followers
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#creative-flyer-design" onClick={closeNav}>
                      <i className="bi bi-palette-fill me-2 text-accent"></i> Creative & Flyer Design
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#landing-page-strategy" onClick={closeNav}>
                      <i className="bi bi-layout-text-window me-2 text-accent"></i> Landing Page Strategy
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing-services#analytics-reporting" onClick={closeNav}>
                      <i className="bi bi-bar-chart-line me-2 text-accent"></i> Analytics & Reporting
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* 4. Web Services (8 Services Dropdown) */}
              <li className="nav-item dropdown">
                <a
                  className={`nav-link custom-nav-link dropdown-toggle ${isWebActive ? 'active' : ''}`}
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Web Services
                </a>
                <ul className="dropdown-menu gohy-dropdown-menu shadow-lg">
                  <li>
                    <NavLink className="dropdown-item fw-semibold" to="/web-services" onClick={closeNav}>
                      <i className="bi bi-laptop me-2 text-accent"></i> All 8 Web Services
                    </NavLink>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#web-development" onClick={closeNav}>
                      <i className="bi bi-code-slash me-2 text-accent"></i> Website Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#web-design" onClick={closeNav}>
                      <i className="bi bi-palette me-2 text-accent"></i> UI/UX & Web Design
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#landing-pages" onClick={closeNav}>
                      <i className="bi bi-layout-text-window me-2 text-accent"></i> Landing Pages
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#ecommerce-development" onClick={closeNav}>
                      <i className="bi bi-cart3 me-2 text-accent"></i> E-commerce Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#web-applications" onClick={closeNav}>
                      <i className="bi bi-layers me-2 text-accent"></i> Web Applications
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#seo-optimization" onClick={closeNav}>
                      <i className="bi bi-speedometer2 me-2 text-accent"></i> SEO & Web Optimization
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#maintenance-support" onClick={closeNav}>
                      <i className="bi bi-shield-check me-2 text-accent"></i> Maintenance & Support
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/web-services#hosting-domains" onClick={closeNav}>
                      <i className="bi bi-hdd-network me-2 text-accent"></i> Hosting & Domains
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* 5. Our Work */}
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/portfolio"
                  onClick={closeNav}
                >
                  Our Work
                </NavLink>
              </li>

              {/* 6. Contact */}
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/contact"
                  onClick={closeNav}
                >
                  Contact
                </NavLink>
              </li>
            </ul>

            {/* Desktop Actions (Theme Toggle + Prominent "Book Free Audit" CTA) */}
            <div className="d-flex align-items-center gap-3">
              <button
                type="button"
                className="btn btn-theme-toggle d-none d-lg-flex"
                onClick={toggleTheme}
                aria-label={toggleLabel}
                title={toggleLabel}
              >
                <i className={`bi ${isDark ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill'}`}></i>
              </button>
              <button
                type="button"
                className="btn btn-gohy-primary rounded-pill px-4 py-2 fw-bold text-nowrap d-none d-lg-inline-flex align-items-center gap-2"
                onClick={handleAuditClick}
              >
                <span>Book a Free Marketing Audit</span>
                <i className="bi bi-arrow-right-short fs-5"></i>
              </button>
            </div>

            {/* Mobile "Book a Free Marketing Audit" Button */}
            <div className="d-lg-none mt-3 pt-3 border-top">
              <button
                type="button"
                className="btn btn-gohy-primary rounded-pill w-100 py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
                onClick={handleAuditClick}
              >
                <span>Book a Free Marketing Audit</span>
                <i className="bi bi-arrow-right-short fs-5"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
