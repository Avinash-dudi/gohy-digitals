import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import SectionEyebrow from '../components/SectionEyebrow';

/**
 * ContactPage Component (Route: /contact)
 * Clean 2-Column Split:
 * - Left: Single unified elevated dark surface ("Reach GoHy Digitals") with subtle grid
 *   texture, ambient emerald glow, and clean borderless channel rows
 * - Right: Elevated Contact Form container with full-stack validation
 * - Bottom: Full-width responsive Google Map embed of Hyderabad HQ
 */
export default function ContactPage() {
  usePageMeta(
    'Contact Us — Hyderabad Office & Free Project Enquiry',
    'Get in touch with GoHy Digitals. Connect directly with our team in Hyderabad via phone, WhatsApp, email, or send us your project requirements.'
  );

  const officeAddress = "Vijetha Golden Empire, 402, Moosarambagh Road, Opposite Pillar 1504, Moosarambagh, Dilsukhnagar, Hyderabad, Telangana 500036";
  const mapsSearchUrl = "https://maps.google.com/?q=Vijetha+golden+empire,+402,+Moosarambagh+Rd,+opposite+pillar+no+1504,+Moosarambagh,+East+Prasanth+Nagar,+Dilsukhnagar,+Hyderabad,+Telangana+500036";

  return (
    <div className="contact-page">
      {/* 1. Page Header */}
      <PageHeader
        badge="Get In Touch"
        title="Let's Discuss Your Project and Growth Goals"
        subtitle="Have questions about our performance marketing campaigns, web development, or want to audit your current digital channels? Reach out through any channel below."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Trust Strip */}
      <div className="container text-center pt-4 pb-2">
        <div className="d-flex flex-wrap justify-content-center gap-4 small text-secondary">
          <span className="d-flex align-items-center gap-1">
            <i className="bi bi-shield-check" style={{ color: 'var(--gohy-accent)' }}></i> No Obligation Consultation
          </span>
          <span className="d-flex align-items-center gap-1">
            <i className="bi bi-lightning-charge" style={{ color: 'var(--gohy-accent)' }}></i> Prompt Response During Business Hours
          </span>
          <span className="d-flex align-items-center gap-1">
            <i className="bi bi-headset" style={{ color: 'var(--gohy-accent)' }}></i> Direct Specialist Access
          </span>
        </div>
      </div>

      {/* 2. Main 2-Column Contact Section */}
      <section className="py-5 position-relative">
        <div className="container py-3">
          <div className="row g-5 align-items-stretch">
            {/* Left Column: Unified Dark Elevated Panel (Zero Nested Channel Boxes) */}
            <div className="col-lg-5">
              <Reveal className="h-100">
                <div className="gohy-surface-panel h-100 p-4 p-md-5 rounded-4 d-flex flex-column justify-content-between position-relative overflow-hidden">
                  <div className="grid-bg position-absolute top-0 start-0 w-100 h-100 opacity-25" aria-hidden="true"></div>
                  <div className="problem-glow-orb" aria-hidden="true"></div>

                  <div className="position-relative z-1">
                    <SectionEyebrow label="Direct Channels" className="mb-3" />

                    <h2 className="h3 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                      Reach GoHy Digitals
                    </h2>

                    <p className="text-secondary leading-relaxed mb-4">
                      Have a question about our services, pricing, or want to explore how we can grow your business? Reach out directly.
                    </p>

                    {/* Clean Borderless Channel List */}
                    <div className="d-flex flex-column">
                      {/* Channel 1: Phone & WhatsApp */}
                      <div className="execution-pillar-row">
                        <div className="d-flex align-items-start gap-3">
                          <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '42px', height: '42px' }}>
                            <i className="bi bi-telephone-fill" style={{ color: 'var(--gohy-accent)' }}></i>
                          </div>
                          <div>
                            <div className="fw-semibold text-white small mb-1">Direct Line &amp; WhatsApp</div>
                            <div className="text-secondary small font-monospace mb-2">+91 77995 74077</div>
                            <div className="d-flex flex-wrap gap-2">
                              <a href="tel:+917799574077" className="btn btn-sm btn-gohy-primary rounded-pill px-3 fw-semibold">
                                Call Now
                              </a>
                              <a
                                href="https://wa.me/917799574077?text=Hi%20GoHy%20Digitals%2C%20I%20would%20like%20to%20discuss%20a%20project."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-gohy-outline rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1"
                              >
                                <i className="bi bi-whatsapp" style={{ color: '#25D366' }}></i>
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Channel 2: Official Email */}
                      <div className="execution-pillar-row">
                        <div className="d-flex align-items-start gap-3">
                          <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '42px', height: '42px' }}>
                            <i className="bi bi-envelope-fill" style={{ color: 'var(--gohy-accent)' }}></i>
                          </div>
                          <div>
                            <div className="fw-semibold text-white small mb-1">Email Inquiries</div>
                            <a href="mailto:contact@gohydigital.com" className="text-secondary small font-monospace hover-accent d-inline-block">
                              contact@gohydigital.com
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Channel 3: Hyderabad Office Address */}
                      <div className="execution-pillar-row">
                        <div className="d-flex align-items-start gap-3">
                          <div className="feature-icon-wrapper flex-shrink-0" style={{ width: '42px', height: '42px' }}>
                            <i className="bi bi-geo-alt-fill" style={{ color: 'var(--gohy-accent)' }}></i>
                          </div>
                          <div>
                            <div className="fw-semibold text-white small mb-1">Hyderabad Headquarters</div>
                            <p className="text-secondary small mb-2 leading-relaxed">
                              {officeAddress}
                            </p>
                            <div className="text-secondary small mb-2">
                              <i className="bi bi-clock me-1" style={{ color: 'var(--gohy-accent)' }}></i>
                              Monday &ndash; Saturday: 10:00 AM &ndash; 8:00 PM
                            </div>
                            <a
                              href={mapsSearchUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-decoration-none small d-inline-flex align-items-center gap-1 hover-accent"
                              style={{ color: 'var(--gohy-accent)' }}
                            >
                              <span>Get Directions</span>
                              <i className="bi bi-box-arrow-up-right small"></i>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Response Commitment */}
                  <div className="position-relative z-1 pt-4 mt-4 border-top text-secondary small d-flex align-items-center gap-2" style={{ borderColor: 'var(--gohy-border)' }}>
                    <i className="bi bi-lightning-charge-fill" style={{ color: 'var(--gohy-accent)' }}></i>
                    <span>Prompt response during business hours (10:00 AM &ndash; 8:00 PM).</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Tell Us About Your Project Form */}
            <div className="col-lg-7">
              <Reveal delay={80} className="h-100">
                <div className="gohy-surface-panel h-100 p-4 p-md-5 rounded-4 position-relative">
                  <div className="mb-4">
                    <SectionEyebrow label="Send a Message" className="mb-3" />
                    <h2 className="h3 fw-extrabold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                      Tell Us About Your Project
                    </h2>
                    <p className="text-secondary small leading-relaxed mb-0">
                      No spam, no obligation. We'll analyze your requirements, review your current channels, and follow up with an actionable growth proposal.
                    </p>
                  </div>

                  {/* Full-Stack Contact Form */}
                  <ContactForm formId="contact-page-form" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Hyderabad Location Map */}
      <section className="py-5 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
        <div className="container py-4">
          <div className="text-center mx-auto mb-4" style={{ maxWidth: '680px' }}>
            <h3 className="h4 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
              Find Us on the Map
            </h3>
            <p className="text-secondary small mb-0">
              Conveniently located near Moosarambagh Metro Station in Hyderabad.
            </p>
          </div>

          <div className="rounded-4 overflow-hidden shadow-lg" style={{ border: '1px solid var(--gohy-border)', height: '400px' }}>
            <iframe
              title="GoHy Digitals Hyderabad Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.6713915848834!2d78.50854427493457!3d17.379566983506725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb98ff484c2a7f%3A0xe54e2a865b214df9!2sVijetha%20Golden%20Empire!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
