import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import { serviceDetailsData } from '../data/servicesData';
import CTASection from '../components/CTASection';

/**
 * ServiceDetailPage Component (Dynamic Route: /services/:serviceSlug)
 * Renders dedicated in-depth content for all 7 required individual service pages:
 * 1. /services/seo-sem
 * 2. /services/social-media-marketing
 * 3. /services/ppc-advertising
 * 4. /services/ecommerce
 * 5. /services/website-development
 * 6. /services/ui-ux-design
 * 7. /services/maintenance
 */
export default function ServiceDetailPage({ onOpenConsultation }) {
  const { serviceSlug } = useParams();

  const service = serviceDetailsData[serviceSlug];

  usePageMeta(
    service ? `${service.title} Services` : 'Service Details',
    service ? service.overview : 'Professional digital agency services by GoHy Digitals.'
  );

  // If the service does not exist in our data, redirect safely to web services
  if (!service) {
    return <Navigate to="/web-services" replace />;
  }

  const categoryLabel = service.category === 'digital-marketing' ? 'Digital Marketing' : 'Web Services';
  const categoryPath = service.category === 'digital-marketing' ? '/digital-marketing' : '/web-services';

  return (
    <div className="service-detail-page">
      <PageHeader
        badge={categoryLabel}
        title={service.title}
        subtitle={service.tagline}
        breadcrumbs={[
          { label: categoryLabel, path: categoryPath },
          { label: service.title }
        ]}
      />

      {/* Service Overview & Key Value */}
      <section className="service-overview-section py-5 overflow-hidden">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-7">
              <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-info-circle me-1"></i> Service Overview
              </span>
              <h2 className="display-6 fw-bold mb-4">What This Service Delivers</h2>
              <p className="text-secondary leading-relaxed mb-4 fs-5">
                {service.overview}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-gohy-primary px-4 py-2 rounded-pill fw-semibold"
                  onClick={onOpenConsultation}
                >
                  Request Consultation For {service.title}
                </button>
                <Link to="/contact" className="btn btn-gohy-outline px-4 py-2 rounded-pill fw-semibold">
                  Get In Touch
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="gohy-card p-4 p-md-5 rounded-4 text-center">
                <div className="service-detail-icon-box mx-auto mb-4">
                  <i className={`bi ${service.icon} text-accent fs-1`}></i>
                </div>
                <h3 className="h4 fw-bold mb-2">{service.title}</h3>
                <p className="text-secondary small mb-4">
                  Delivered with verified standards, dedicated account support, and continuous performance tracking.
                </p>
                <div className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25 text-start small">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-check-circle-fill text-accent"></i>
                    <span>Customized Strategy for Your Business</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-check-circle-fill text-accent"></i>
                    <span>Transparent Execution & Reporting</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-accent"></i>
                    <span>Dedicated Technical & Account Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features & Deliverables */}
      <section className="service-features-section py-5 my-4">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-stars me-1"></i> Capabilities
            </span>
            <h2 className="display-6 fw-bold mb-3">Key Features & Deliverables</h2>
            <p className="text-secondary max-w-650 mx-auto">
              Everything included in our {service.title} package.
            </p>
          </div>

          <div className="row g-4">
            {service.features.map((feature, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="gohy-card h-100 p-4 rounded-4">
                  <div className="feature-icon-wrapper mb-3">
                    <i className="bi bi-check2-circle text-accent fs-4"></i>
                  </div>
                  <h4 className="h5 fw-bold mb-2">{feature.title}</h4>
                  <p className="text-secondary small mb-0">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section className="service-process-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-diagram-3 me-1"></i> Structured Methodology
            </span>
            <h2 className="display-6 fw-bold mb-3">Our 4-Step Execution Process</h2>
            <p className="text-secondary max-w-650 mx-auto">
              How we take your {service.title} project from initial discovery to measurable outcomes.
            </p>
          </div>

          <div className="row g-4">
            {service.process.map((step, sIdx) => (
              <div key={sIdx} className="col-lg-3 col-md-6">
                <div className="gohy-card p-4 rounded-4 text-center h-100 position-relative">
                  <div className="step-circle mb-3 mx-auto">{step.step}</div>
                  <h4 className="h5 fw-bold mb-2">{step.title}</h4>
                  <p className="text-secondary small mb-0">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Accordion) */}
      <section className="service-faq-section py-5 my-4">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-question-circle me-1"></i> Clarifications
            </span>
            <h2 className="display-6 fw-bold mb-3">Frequently Asked Questions</h2>
            <p className="text-secondary max-w-650 mx-auto">
              Common questions about our {service.title} process, timelines, and deliverables.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion gohy-accordion" id="serviceFaqAccordion">
                {service.faqs.map((faq, fIdx) => (
                  <div className="accordion-item mb-3 rounded-3 overflow-hidden border border-secondary border-opacity-25" key={fIdx}>
                    <h2 className="accordion-header" id={`heading${fIdx}`}>
                      <button
                        className={`accordion-button ${fIdx !== 0 ? 'collapsed' : ''}`}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#collapse${fIdx}`}
                        aria-expanded={fIdx === 0 ? 'true' : 'false'}
                        aria-controls={`collapse${fIdx}`}
                      >
                        <i className="bi bi-question-diamond me-2 text-accent"></i>
                        <span className="fw-semibold">{faq.q}</span>
                      </button>
                    </h2>
                    <div
                      id={`collapse${fIdx}`}
                      className={`accordion-collapse collapse ${fIdx === 0 ? 'show' : ''}`}
                      aria-labelledby={`heading${fIdx}`}
                      data-bs-parent="#serviceFaqAccordion"
                    >
                      <div className="accordion-body text-secondary small leading-relaxed">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title={`Get Started with ${service.title}`}
        subtitle="Schedule a free consultation call with our team to discuss your goals and receive a tailored proposal."
      />
    </div>
  );
}
