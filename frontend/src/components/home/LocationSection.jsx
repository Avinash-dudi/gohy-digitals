import React from 'react';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Hyderabad Office Location Section
 * Minimal elevated HQ panel paired cleanly with responsive Google Maps embed.
 */
export default function LocationSection() {
  const officeAddress = "Vijetha Golden Empire, 402, Moosarambagh Road, Opposite Pillar 1504, Moosarambagh, Dilsukhnagar, Hyderabad, Telangana 500036";
  const mapsSearchUrl = "https://www.google.com/maps/search/?api=1&query=Vijetha+Golden+Empire+Moosarambagh+Hyderabad";

  return (
    <section id="location" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <SectionEyebrow label="Our Presence" centered />

            <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              Our Hyderabad Office
            </h2>

            <p className="text-secondary leading-relaxed">
              Visit our office or schedule an in-person strategy session with our team in Hyderabad.
            </p>
          </div>
        </Reveal>

        {/* 2-Column Split: Un-Boxed Elevated Info Card & Map */}
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <Reveal className="h-100">
              <div className="gohy-surface-panel h-100 p-4 p-md-5 rounded-4 d-flex flex-column justify-content-between">
                <div className="problem-glow-orb" aria-hidden="true"></div>
                <div className="position-relative z-1">
                  <h3 className="h4 fw-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                    GoHy Digitals HQ
                  </h3>

                  <div className="d-flex align-items-start gap-3 mb-4">
                    <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-geo-alt" style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <div>
                      <div className="fw-semibold small text-white mb-1">Office Address</div>
                      <p className="text-secondary small mb-0 leading-relaxed">
                        {officeAddress}
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3 mb-4">
                    <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-clock" style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <div>
                      <div className="fw-semibold small text-white mb-1">Office Hours</div>
                      <p className="text-secondary small mb-0 leading-relaxed">
                        Monday &ndash; Saturday: 10:00 AM &ndash; 8:00 PM<br />
                        Sunday: Closed (Campaign support on call)
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3 mb-4">
                    <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-telephone" style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <div>
                      <div className="fw-semibold small text-white mb-1">Direct Line &amp; WhatsApp</div>
                      <p className="text-secondary small mb-0">
                        <a href="tel:+917799574077" className="text-secondary text-decoration-none hover-accent">
                          +91 77995 74077
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '40px', height: '40px' }}>
                      <i className="bi bi-envelope" style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <div>
                      <div className="fw-semibold small text-white mb-1">Email Inquiries</div>
                      <p className="text-secondary small mb-0">
                        <a href="mailto:contact@gohydigital.com" className="text-secondary text-decoration-none hover-accent">
                          contact@gohydigital.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="position-relative z-1 pt-4 mt-4 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
                  <a
                    href={mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gohy-outline w-100 py-2 rounded-pill small fw-semibold d-inline-flex align-items-center justify-content-center gap-2"
                  >
                    <i className="bi bi-map"></i>
                    <span>Open in Google Maps</span>
                    <i className="bi bi-box-arrow-up-right small"></i>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="col-lg-7">
            <Reveal delay={80} className="h-100">
              <div className="rounded-4 overflow-hidden h-100 shadow-lg" style={{ minHeight: '380px', border: '1px solid var(--gohy-border)' }}>
                <iframe
                  title="GoHy Digitals Hyderabad Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.6713915848834!2d78.50854427493457!3d17.379566983506725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb98ff484c2a7f%3A0xe54e2a865b214df9!2sVijetha%20Golden%20Empire!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '380px', filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
