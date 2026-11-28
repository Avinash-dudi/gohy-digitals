import React, { useState } from 'react';

/**
 * Navbar Component with Theme Switcher & Consultation Modal Trigger
 */
function Navbar({ theme, toggleTheme, onOpenConsultation }) {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);

  const toggleNavbar = () => {
    setIsNavCollapsed(!isNavCollapsed);
  };

  const closeNav = () => {
    setIsNavCollapsed(true);
  };

  const isDark = theme === 'dark';
  const toggleLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  const handleConsultationClick = (e) => {
    closeNav();
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <header className="header-wrapper">
      <nav className="navbar navbar-expand-lg fixed-top gohy-navbar py-3" aria-label="Main Navigation">
        <div className="container">
        {/* Brand Logo */}
        <a className="navbar-brand d-flex align-items-center gap-2" href="#home" onClick={closeNav}>
          <span className="brand-dot"></span>
          <span className="brand-text">
            GoHy <span className="brand-accent">Digitals</span>
          </span>
        </a>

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
            className="navbar-toggler custom-toggler"
            type="button"
            onClick={toggleNavbar}
            aria-controls="navbarContent"
            aria-expanded={!isNavCollapsed}
            aria-label="Toggle navigation"
          >
            <i className={`bi ${isNavCollapsed ? 'bi-list' : 'bi-x-lg'} fs-3`}></i>
          </button>
        </div>

        {/* Collapsible Menu Links */}
        <div className={`navbar-collapse ${isNavCollapsed ? 'collapse' : 'show'}`} id="navbarContent">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2 text-center py-3 py-lg-0">
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#home" onClick={closeNav}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#features" onClick={closeNav}>
                Features
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#portfolio" onClick={closeNav}>
                Our Work
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#services" onClick={closeNav}>
                Services
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#technologies" onClick={closeNav}>
                Technologies
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#testimonials" onClick={closeNav}>
                Testimonials
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link custom-nav-link" href="#contact" onClick={closeNav}>
                Contact
              </a>
            </li>
          </ul>

          {/* Desktop Right Actions: Theme Toggle + Free Consultation CTA */}
          <div className="d-flex align-items-center justify-content-center gap-2">
            {/* Desktop Theme Switcher */}
            <button
              type="button"
              className="btn btn-theme-toggle d-none d-lg-inline-flex"
              onClick={toggleTheme}
              aria-label={toggleLabel}
              title={toggleLabel}
            >
              <i className={`bi ${isDark ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill'}`}></i>
            </button>

            {/* Consultation Button */}
            <button
              type="button"
              className="btn btn-accent btn-sm px-4 py-2"
              onClick={handleConsultationClick}
            >
              <i className="bi bi-chat-text-fill"></i> Free Consultation
            </button>
          </div>
        </div>
      </div>
    </nav>
  </header>
  );
}

export default Navbar;
