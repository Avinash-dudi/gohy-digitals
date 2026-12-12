import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import { serviceDetailsData } from '../data/servicesData';
import CTASection from '../components/CTASection';
import NotFoundPage from './NotFoundPage';
import Reveal from '../components/Reveal';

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
 *
 * Implements defensive data guards and renders NotFoundPage for invalid slugs.
 */
export default function ServiceDetailPage({ onOpenConsultation }) {
  const { serviceSlug } = useParams();

  const service = serviceSlug ? serviceDetailsData[serviceSlug] : null;

  usePageMeta(
    service ? `${service.title} Services` : 'Service Not Found',
    service ? service.overview : 'Professional digital agency services by GoHy Digitals.'
  );

  // If the service does not exist in our data, display proper NotFoundPage
  if (!service) {
    return <NotFoundPage />;
  }

  // Safe array fallbacks to prevent any runtime mapping errors
  const features = Array.isArray(service.features) ? service.features : [];
  const process = Array.isArray(service.process) ? service.process : [];
  const faqs = Array.isArray(service.faqs) ? service.faqs : [];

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
              <h2 className="display-6 fw-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                What This Service Delivers
              </h2>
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
              <div className="gohy-card p-4 p-md-5 rounded-4 text-center border">
                <div className="feature-icon-wrapper mx-auto mb-4" style={{ width: '64px', height: '64px' }}>
                  <i className={`bi ${service.icon} text-accent fs-2`} style={{ color: 'var(--gohy-accent)' }}></i>
                </div>
                <h3 className="h4 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {service.title}
                </h3>
                <p className="text-secondary small mb-4 leading-relaxed">
                  Delivered with verified standards, dedicated account support, and continuous performance tracking.
                </p>
                <div className="p-3 rounded-3 border text-start small" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-check-circle-fill text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                    <span>Customized Strategy for Your Business</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-check-circle-fill text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                    <span>Transparent Execution & Reporting</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                    <span>Dedicated Technical & Account Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features & Deliverables */}
      {features.length > 0 && (
        <section className="service-features-section py-5 my-4 border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
          <div className="container py-3">
            <div className="text-center mb-5">
              <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-stars me-1"></i> Capabilities
              </span>
              <h2 className="display-6 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Key Features & Deliverables
              </h2>
              <p className="text-secondary max-w-650 mx-auto">
                Everything included in our {service.title} engagement.
              </p>
            </div>

            <div className="row g-4">
              {features.map((feature, idx) => (
                <div key={idx} className="col-lg-4 col-md-6">
                  <Reveal delay={(idx % 3) * 65} className="h-100">
                    <div className="gohy-card h-100 p-4 rounded-4 border">
                      <div className="feature-icon-wrapper mb-3" style={{ width: '48px', height: '48px' }}>
                        <i className="bi bi-check2-circle text-accent fs-4" style={{ color: 'var(--gohy-accent)' }}></i>
                      </div>
                      <h4 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {feature.title}
                      </h4>
                      <p className="text-secondary small mb-0 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4-Step Process Section */}
      {process.length > 0 && (
        <section className="service-process-section py-5">
          <div className="container py-3">
            <div className="text-center mb-5">
              <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-diagram-3 me-1"></i> Structured Methodology
              </span>
              <h2 className="display-6 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Our 4-Step Execution Process
              </h2>
              <p className="text-secondary max-w-650 mx-auto">
                How we take your {service.title} project from initial discovery to measurable outcomes.
              </p>
            </div>

            <div className="row g-4">
              {process.map((step, sIdx) => (
                <div key={sIdx} className="col-lg-3 col-md-6">
                  <Reveal delay={sIdx * 70} className="h-100">
                    <div className="gohy-card p-4 rounded-4 text-center h-100 position-relative border">
                      <div className="step-circle mb-3 mx-auto" style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--gohy-surface)', border: '1px solid var(--gohy-accent)', color: 'var(--gohy-accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                        {step.step}
                      </div>
                      <h4 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {step.title}
                      </h4>
                      <p className="text-secondary small mb-0 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions (Accordion) */}
      {faqs.length > 0 && (
        <section className="service-faq-section py-5 my-4 border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
          <div className="container py-3">
            <div className="text-center mb-5">
              <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-question-circle me-1"></i> Clarifications
              </span>
              <h2 className="display-6 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Frequently Asked Questions
              </h2>
              <p className="text-secondary max-w-650 mx-auto">
                Common questions about our {service.title} process, timelines, and deliverables.
              </p>
            </div>

            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="accordion gohy-accordion" id="serviceFaqAccordion">
                  {faqs.map((faq, fIdx) => (
                    <div className="accordion-item mb-3 rounded-3 overflow-hidden border" key={fIdx} style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
                      <h3 className="accordion-header" id={`heading${fIdx}`}>
                        <button
                          className={`accordion-button ${fIdx !== 0 ? 'collapsed' : ''}`}
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapse${fIdx}`}
                          aria-expanded={fIdx === 0 ? 'true' : 'false'}
                          aria-controls={`collapse${fIdx}`}
                          style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-text-primary)' }}
                        >
                          <i className="bi bi-question-diamond me-2 text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                          <span className="fw-semibold">{faq.q}</span>
                        </button>
                      </h3>
                      <div
                        id={`collapse${fIdx}`}
                        className={`accordion-collapse collapse ${fIdx === 0 ? 'show' : ''}`}
                        aria-labelledby={`heading${fIdx}`}
                        data-bs-parent="#serviceFaqAccordion"
                      >
                        <div className="accordion-body text-secondary small leading-relaxed" style={{ backgroundColor: 'var(--gohy-surface)' }}>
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
      )}

      {/* CTA Section */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title={`Get Started with ${service.title}`}
        subtitle="Schedule a free consultation call with our team to discuss your goals and receive a tailored proposal."
      />
    </div>
  );
}