import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';

/**
 * ContactPage Component (Route: /contact)
 * Contains the validated enquiry form, office address, Google Maps, phone, WhatsApp and hours.
 */
export default function ContactPage() {
  usePageMeta(
    'Contact Us — Hyderabad Office & Free Project Enquiry',
    'Get in touch with GoHy Digitals. Visit our Moosarambagh office in Hyderabad, phone +91 96187 90401, or submit your project details.'
  );

  return (
    <div className="contact-page">
      <PageHeader
        badge="Get In Touch"
        title="Contact GoHy Digitals"
        subtitle="Have a project in mind, need a quote, or want to discuss scaling your digital presence? Send us a message or visit our Hyderabad office."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="contact-details-section py-5">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            {/* Left Column: Contact Form with Real-time Validation */}
            <div className="col-lg-7">
              <div className="gohy-card h-100 p-4 p-md-5 rounded-4 position-relative">
                <div className="mb-4">
                  <span className="badge gohy-badge px-3 py-2 rounded-pill mb-2">
                    <i className="bi bi-chat-dots me-1"></i> Send Us A Message
                  </span>
                  <h2 className="h3 fw-bold mb-2">Start A Conversation</h2>
                  <p className="text-secondary small mb-0">
                    Fill out the form below. We will review your requirements and respond promptly.
                  </p>
                </div>
                {/* Embedded ContactForm component which has the working Spring Boot API integration & client-side validation */}
                <ContactForm />
              </div>
            </div>

            {/* Right Column: Verified Office Location & Contact Channels */}
            <div className="col-lg-5">
              <div className="d-flex flex-column gap-4 h-100">
                {/* Office Card */}
                <div className="gohy-card p-4 rounded-4">
                  <h3 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
                    <i className="bi bi-geo-alt-fill text-accent"></i>
                    <span>Office Address</span>
                  </h3>
                  <p className="text-secondary small mb-3">
                    Vijetha Golden Empire, 402, Moosarambagh Rd, Opposite pillar no 1504, Moosarambagh, East Prasanth Nagar, Dilsukhnagar, Hyderabad, Telangana 500036
                  </p>
                  <div className="d-flex align-items-center gap-2 small text-secondary mb-3">
                    <i className="bi bi-clock-fill text-accent"></i>
                    <span>Working Hours: 10:00 AM – 8:00 PM (Mon – Sat)</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Vijetha+golden+empire+Moosarambagh+Hyderabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-success btn-sm rounded-pill w-100 fw-semibold"
                  >
                    <i className="bi bi-map me-1"></i> Open in Google Maps
                  </a>
                </div>

                {/* Direct Communications Card */}
                <div className="gohy-card p-4 rounded-4">
                  <h3 className="h5 fw-bold mb-3 d-flex align-items-center gap-2">
                    <i className="bi bi-telephone-fill text-accent"></i>
                    <span>Direct Communication</span>
                  </h3>
                  <div className="d-flex flex-column gap-3 small">
                    <div className="d-flex align-items-center justify-content-between p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <div>
                        <div className="text-muted extra-small">Phone Support</div>
                        <div className="fw-bold">+91 96187 90401</div>
                      </div>
                      <a href="tel:+919618790401" className="btn btn-sm btn-gohy-primary rounded-pill px-3">
                        Call Now
                      </a>
                    </div>

                    <div className="d-flex align-items-center justify-content-between p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <div>
                        <div className="text-muted extra-small">WhatsApp Chat</div>
                        <div className="fw-bold">+91 96187 90401</div>
                      </div>
                      <a
                        href="https://wa.me/919618790401"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-success rounded-pill px-3"
                      >
                        <i className="bi bi-whatsapp me-1"></i> Chat
                      </a>
                    </div>

                    <div className="d-flex align-items-center justify-content-between p-2 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <div>
                        <div className="text-muted extra-small">Official Email</div>
                        <div className="fw-bold">contact@gohydigital.com</div>
                      </div>
                      <a href="mailto:contact@gohydigital.com" className="btn btn-sm btn-gohy-outline rounded-pill px-3">
                        Email
                      </a>
                    </div>
                  </div>
                </div>

                {/* Embedded Google Map Preview */}
                <div className="gohy-card p-2 rounded-4 overflow-hidden flex-grow-1 min-h-200">
                  <iframe
                    title="GoHy Digitals Office Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.8228303038626!2d78.508535!3d17.372224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9841f3e7b165%3A0xb3a8269784382601!2sMoosarambagh%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '220px', borderRadius: '12px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
