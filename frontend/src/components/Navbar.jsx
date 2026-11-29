import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

/**
 * Reusable Multi-Page Navbar with Dropdown Menus and Active Indicators
 */
export default function Navbar({ theme, toggleTheme, onOpenConsultation }) {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const location = useLocation();

  const toggleNavbar = () => {
    setIsNavCollapsed(!isNavCollapsed);
  };

  const closeNav = () => {
    setIsNavCollapsed(true);
    // Explicitly close any open Bootstrap dropdown menus upon navigation
    if (typeof document !== 'undefined') {
      const openDropdowns = document.querySelectorAll('.dropdown-menu.show');
      openDropdowns.forEach((menu) => menu.classList.remove('show'));
      const openToggles = document.querySelectorAll('.dropdown-toggle[aria-expanded="true"]');
      openToggles.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    }
  };

  // Close dropdowns on route changes
  useEffect(() => {
    closeNav();
  }, [location.pathname]);

  const isDark = theme === 'dark';
  const toggleLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  const handleConsultationClick = (e) => {
    closeNav();
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  const isServicesActive = location.pathname.startsWith('/services') ||
    location.pathname === '/digital-marketing' ||
    location.pathname === '/web-services';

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
              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/about"
                  onClick={closeNav}
                >
                  About
                </NavLink>
              </li>

              {/* Digital Marketing Dropdown */}
              <li className="nav-item dropdown">
                <a
                  className={`nav-link custom-nav-link dropdown-toggle ${location.pathname.includes('digital-marketing') || location.pathname.includes('seo-sem') || location.pathname.includes('social-media') || location.pathname.includes('ppc') ? 'active' : ''}`}
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Digital Marketing
                </a>
                <ul className="dropdown-menu gohy-dropdown-menu shadow-lg">
                  <li>
                    <NavLink className="dropdown-item" to="/digital-marketing" onClick={closeNav}>
                      <i className="bi bi-grid me-2 text-accent"></i> All Marketing Services
                    </NavLink>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/seo-sem" onClick={closeNav}>
                      <i className="bi bi-search me-2 text-accent"></i> SEO & SEM Solutions
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/social-media-marketing" onClick={closeNav}>
                      <i className="bi bi-instagram me-2 text-accent"></i> Social Media Marketing
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/ppc-advertising" onClick={closeNav}>
                      <i className="bi bi-graph-up-arrow me-2 text-accent"></i> PPC Advertising
                    </NavLink>
                  </li>
                </ul>
              </li>

              {/* Web Services Dropdown */}
              <li className="nav-item dropdown">
                <a
                  className={`nav-link custom-nav-link dropdown-toggle ${location.pathname.includes('web-services') || location.pathname.includes('website-development') || location.pathname.includes('ecommerce') || location.pathname.includes('ui-ux') || location.pathname.includes('maintenance') ? 'active' : ''}`}
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Web Services
                </a>
                <ul className="dropdown-menu gohy-dropdown-menu shadow-lg">
                  <li>
                    <NavLink className="dropdown-item" to="/web-services" onClick={closeNav}>
                      <i className="bi bi-laptop me-2 text-accent"></i> All Web Services
                    </NavLink>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/website-development" onClick={closeNav}>
                      <i className="bi bi-code-slash me-2 text-accent"></i> Website Development
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/ecommerce" onClick={closeNav}>
                      <i className="bi bi-cart3 me-2 text-accent"></i> E-commerce Solutions
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/ui-ux-design" onClick={closeNav}>
                      <i className="bi bi-palette me-2 text-accent"></i> UI/UX Design
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/services/maintenance" onClick={closeNav}>
                      <i className="bi bi-shield-check me-2 text-accent"></i> Website Maintenance
                    </NavLink>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/portfolio"
                  onClick={closeNav}
                >
                  Our Work
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className={({ isActive }) => `nav-link custom-nav-link ${isActive ? 'active' : ''}`}
                  to="/technologies"
                  onClick={closeNav}
                >
                  Technologies
                </NavLink>
              </li>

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

            {/* Desktop Actions (Theme Toggle + CTA) */}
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
                className="btn btn-gohy-primary rounded-pill px-3 py-2 fw-semibold text-nowrap"
                onClick={handleConsultationClick}
              >
                Free Consultation
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
