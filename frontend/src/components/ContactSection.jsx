import React from 'react';
import ContactForm from './ContactForm.jsx';

/**
 * ContactSection Component — Split Two-Column Contact Layout
 *
 * Left Column: Reusable ContactForm
 * Right Column: Verified Public Company Information (Phone, WhatsApp, Address, Timings)
 */
function ContactSection() {
  const verifiedMapLink =
    'https://maps.google.com/?q=Vijetha+golden+empire,+402,+Moosarambagh+Rd,+opposite+pillar+no+1504,+Moosarambagh,+East+Prasanth+Nagar,+Dilsukhnagar,+Hyderabad,+Telangana+500036';

  const verifiedWhatsappLink = 'https://wa.me/917799574077';

  return (
    <section id="contact" className="py-5 contact-section position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
            <i className="bi bi-chat-text-fill"></i>
            <span>Get In Touch</span>
          </div>

          <h2 className="section-title fw-bold mb-3">
            Let's Discuss Your Project
          </h2>

          <p className="section-description">
            Have a project in mind or need digital marketing guidance? Fill out the
            enquiry form or reach out to our team directly.
          </p>
        </div>

        {/* Two-Column Responsive Layout */}
        <div className="row g-4 align-items-stretch">
          {/* Left Column: Contact Form */}
          <div className="col-lg-7 col-12">
            <div className="gohy-card h-100 p-4 p-md-5 rounded-4">
              <h3 className="fw-bold fs-4 mb-2">Send us a Message</h3>
              <p className="text-secondary small mb-4">
                Provide your details below to start a direct consultation with our specialists.
              </p>

              <ContactForm formId="section" />
            </div>
          </div>

          {/* Right Column: Verified Company Contact Details */}
          <div className="col-lg-5 col-12">
            <div className="gohy-card h-100 p-4 p-md-5 rounded-4 d-flex flex-column justify-content-between">
              <div>
                <h3 className="fw-bold fs-4 mb-2">Contact Details</h3>
                <p className="text-secondary small mb-4">
                  Visit our Hyderabad office or contact us directly via phone or WhatsApp.
                </p>

                {/* Direct Phone */}
                <div className="contact-detail-item d-flex gap-3 mb-4">
                  <div className="contact-icon-box flex-shrink-0">
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                  <div>
                    <span className="text-secondary small d-block">Phone Support</span>
                    <a href="tel:+917799574077" className="contact-link fw-bold fs-5">
                      +91 77995 74077
                    </a>
                  </div>
                </div>

                {/* Direct WhatsApp */}
                <div className="contact-detail-item d-flex gap-3 mb-4">
                  <div className="contact-icon-box flex-shrink-0 whatsapp-box">
                    <i className="bi bi-whatsapp"></i>
                  </div>
                  <div>
                    <span className="text-secondary small d-block">WhatsApp Chat</span>
                    <a
                      href={verifiedWhatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link fw-bold fs-5"
                    >
                      +91 77995 74077
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="contact-detail-item d-flex gap-3 mb-4">
                  <div className="contact-icon-box flex-shrink-0">
                    <i className="bi bi-clock-fill"></i>
                  </div>
                  <div>
                    <span className="text-secondary small d-block">Working Hours</span>
                    <span className="fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>
                      10:00 AM – 8:00 PM
                    </span>
                  </div>
                </div>

                {/* Physical Office Address */}
                <div className="contact-detail-item d-flex gap-3 mb-3">
                  <div className="contact-icon-box flex-shrink-0">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <div>
                    <span className="text-secondary small d-block">Office Address</span>
                    <address className="mb-0 small lh-base not-italic" style={{ color: 'var(--gohy-text-primary)' }}>
                      Vijetha Golden Empire, 402, Moosarambagh Road, opposite Pillar No. 1504,
                      Moosarambagh, East Prasanth Nagar, Dilsukhnagar, Hyderabad, Telangana 500036
                    </address>
                  </div>
                </div>
              </div>

              {/* Verified Google Maps Action Button */}
              <div className="pt-3 border-top border-secondary border-opacity-10 mt-3">
                <a
                  href={verifiedMapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-accent w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                >
                  <i className="bi bi-map-fill"></i>
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
