import React from 'react';

/**
 * Footer Component — Professional Agency Footer
 *
 * Beginner React & Web Development Concepts:
 * 1. Component Modularity:
 *    - Encapsulates site navigation, service highlights, contact details, and copyright.
 * 2. Dynamic Year with new Date().getFullYear():
 *    - Always displays the accurate current year without requiring manual code updates.
 * 3. Accessible & Secure External Links:
 *    - Uses `target="_blank"` and `rel="noopener noreferrer"` to prevent security vulnerabilities (tabnabbing) and protect performance.
 * 4. Responsive Grid with Bootstrap 5:
 *    - Uses `col-lg-4`, `col-lg-2`, `col-md-6`, `col-12` to ensure elegant layout across desktop, tablet, and mobile.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Our Work', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Technologies', href: '#technologies' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const serviceLinks = [
    { name: 'Web Development', href: '#services' },
    { name: 'E-commerce Solutions', href: '#services' },
    { name: 'Digital Marketing', href: '#services' },
    { name: 'Website Maintenance', href: '#services' },
    { name: 'UI/UX Design', href: '#services' },
    { name: 'Website Redesign', href: '#services' },
  ];

  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/gohydigital/',
      icon: 'bi-instagram',
      ariaLabel: 'Visit GoHy Digitals on Instagram',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/company/gohydigital/',
      icon: 'bi-linkedin',
      ariaLabel: 'Visit GoHy Digitals on LinkedIn',
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=61567226187946',
      icon: 'bi-facebook',
      ariaLabel: 'Visit GoHy Digitals on Facebook',
    },
  ];

  return (
    <footer className="gohy-footer position-relative pt-5">
      <div className="container py-4">
        {/* Main 4-Column Grid */}
        <div className="row g-4 g-lg-5 pb-5 border-bottom footer-border">
          {/* Column 1: Brand & About */}
          <div className="col-lg-4 col-md-6 col-12">
            <div className="footer-brand mb-3">
              <a href="#home" className="d-inline-flex align-items-center text-decoration-none">
                <span className="brand-dot me-2"></span>
                <span className="brand-text fs-4">
                  GoHy <span className="brand-accent">Digitals</span>
                </span>
              </a>
            </div>
            <p className="footer-desc mb-4">
              Delivering modern web development, end-to-end digital marketing and tailored
              digital solutions to help businesses build a stronger online presence and scale.
            </p>

            {/* Social Media Links */}
            <div className="footer-social d-flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn d-flex align-items-center justify-content-center"
                  aria-label={social.ariaLabel}
                >
                  <i className={`bi ${social.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h4 className="footer-heading fs-6 fw-bold text-uppercase mb-3">Quick Links</h4>
            <ul className="list-unstyled footer-link-list mb-0">
              {quickLinks.map((link) => (
                <li key={link.name} className="mb-2">
                  <a href={link.href} className="footer-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="col-lg-3 col-md-6 col-6">
            <h4 className="footer-heading fs-6 fw-bold text-uppercase mb-3">Our Services</h4>
            <ul className="list-unstyled footer-link-list mb-0">
              {serviceLinks.map((service) => (
                <li key={service.name} className="mb-2">
                  <a href={service.href} className="footer-link">
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Verified Contact Information */}
          <div className="col-lg-3 col-md-6 col-12">
            <h4 className="footer-heading fs-6 fw-bold text-uppercase mb-3">Contact Info</h4>
            <div className="footer-contact-info">
              {/* Phone Link */}
              <div className="d-flex align-items-start gap-2 mb-3">
                <i className="bi bi-telephone-fill footer-contact-icon mt-1"></i>
                <div>
                  <span className="footer-label d-block">Phone Support</span>
                  <a href="tel:+917799574077" className="footer-link fw-semibold">
                    +91 77995 74077
                  </a>
                </div>
              </div>

              {/* WhatsApp Link */}
              <div className="d-flex align-items-start gap-2 mb-3">
                <i className="bi bi-whatsapp footer-contact-icon text-success mt-1"></i>
                <div>
                  <span className="footer-label d-block">WhatsApp Chat</span>
                  <a
                    href="https://wa.me/917799574077?text=Hi!%20I%27m%20interested%20in%20GoHy%20Digitals%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link fw-semibold"
                  >
                    +91 77995 74077
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="d-flex align-items-start gap-2 mb-3">
                <i className="bi bi-clock-fill footer-contact-icon mt-1"></i>
                <div>
                  <span className="footer-label d-block">Business Hours</span>
                  <span className="footer-text fw-medium">10:00 AM – 8:00 PM</span>
                </div>
              </div>

              {/* Office Address */}
              <div className="d-flex align-items-start gap-2">
                <i className="bi bi-geo-alt-fill footer-contact-icon mt-1"></i>
                <div>
                  <span className="footer-label d-block">Office Location</span>
                  <address className="footer-text mb-0 small lh-base not-italic">
                    Vijetha Golden Empire, 402, Moosarambagh Rd, opposite pillar no 1504,
                    Moosarambagh, East Prasanth Nagar, Dilsukhnagar, Hyderabad, Telangana 500036
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar / Copyright */}
        <div className="row py-4 align-items-center">
          <div className="col-12 text-center">
            <p className="footer-copyright mb-0 small">
              &copy; {currentYear} GoHy Digitals. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
