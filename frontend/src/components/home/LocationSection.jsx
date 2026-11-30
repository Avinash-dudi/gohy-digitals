import React from 'react';

/**
 * Hyderabad Office Location Section — Jathin Media Reference
 * Showcases GoHy Digitals' verified office address in Hyderabad, working hours,
 * contact details, and responsive Google Maps embed.
 */
export default function LocationSection() {
  const officeAddress = "Vijetha Golden Empire, 402, Moosarambagh Road, Opposite Pillar 1504, Moosarambagh, Dilsukhnagar, Hyderabad, Telangana 500036";
  const mapsSearchUrl = "https://www.google.com/maps/search/?api=1&query=Vijetha+Golden+Empire+Moosarambagh+Hyderabad";

  return (
    <section id="location" className="py-5 position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <i className="bi bi-geo-alt" style={{ color: 'var(--gohy-accent)' }}></i>
            <span className="small fw-semibold text-uppercase" style={{ letterSpacing: '0.06em', fontSize: '0.78rem' }}>
              Our Presence
            </span>
          </div>

          <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Our Hyderabad Office
          </h2>

          <p className="text-secondary leading-relaxed">
            Visit our office or schedule an in-person strategy session with our team in Hyderabad.
          </p>
        </div>

        {/* 2-Column Split: Info Card & Map */}
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="gohy-card h-100 p-4 p-md-5 rounded-4 d-flex flex-column justify-content-between">
              <div>
                <h3 className="h4 fw-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  GoHy Digitals HQ
                </h3>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="rounded-3 p-2 d-flex align-items-center justify-content-center"
                       style={{ backgroundColor: 'var(--gohy-surface)', border: '1px solid var(--gohy-border)', minWidth: '40px', height: '40px' }}>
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
                  <div className="rounded-3 p-2 d-flex align-items-center justify-content-center"
                       style={{ backgroundColor: 'var(--gohy-surface)', border: '1px solid var(--gohy-border)', minWidth: '40px', height: '40px' }}>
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
                  <div className="rounded-3 p-2 d-flex align-items-center justify-content-center"
                       style={{ backgroundColor: 'var(--gohy-surface)', border: '1px solid var(--gohy-border)', minWidth: '40px', height: '40px' }}>
                    <i className="bi bi-telephone" style={{ color: 'var(--gohy-accent)' }}></i>
                  </div>
                  <div>
                    <div className="fw-semibold small text-white mb-1">Direct Line & WhatsApp</div>
                    <p className="text-secondary small mb-0">
                      <a href="tel:+919618790401" className="text-secondary text-decoration-none hover-accent">
                        +91 96187 90401
                      </a>
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="rounded-3 p-2 d-flex align-items-center justify-content-center"
                       style={{ backgroundColor: 'var(--gohy-surface)', border: '1px solid var(--gohy-border)', minWidth: '40px', height: '40px' }}>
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

              <div className="pt-4 mt-4 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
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
          </div>

          <div className="col-lg-7">
            <div className="rounded-4 overflow-hidden border h-100" style={{ borderColor: 'var(--gohy-border)', minHeight: '380px' }}>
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
          </div>
        </div>
      </div>
    </section>
  );
}
