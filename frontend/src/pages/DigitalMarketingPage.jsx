import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import { digitalMarketingServices } from '../data/servicesData';
import AuditCTASection from '../components/home/AuditCTASection';

/**
 * DigitalMarketingPage Component (Route: /digital-marketing & /digital-marketing-services)
 * Completely aligned with Jathin Media's 10-Service Alternating Architecture:
 * - Interactive jump bar for all 10 services
 * - Alternating 2-column split layout for each service
 * - In-depth copy, feature checkmarks, and custom visual cards
 * - Free Marketing Audit closing container
 */
export default function DigitalMarketingPage({ onOpenConsultation }) {
  usePageMeta(
    'Digital Marketing Services Built for Better Leads and Business Growth',
    'From paid acquisition and creative campaigns to audits, landing pages, and analytics, our focus is on helping businesses attract relevant audiences, improve campaigns, and build sustainable growth.'
  );

  const handleConsultation = (serviceTitle) => {
    if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <div className="digital-marketing-page">
      {/* 1. Page Header */}
      <PageHeader
        badge="Performance Marketing & Acquisition"
        title="Digital Marketing Services Built for Better Leads and Business Growth"
        subtitle="Every marketing engagement should have a clear strategy and purpose. From paid acquisition and creative campaigns to audits, landing pages, and analytics, our focus is on helping businesses attract relevant audiences, improve campaigns, and build sustainable growth."
        breadcrumbs={[{ label: 'Digital Marketing Services' }]}
      />

      {/* 2. Quick Jump Navigation Pill Strip */}
      <section className="py-3 border-bottom sticky-top" style={{ backgroundColor: 'rgba(8, 10, 13, 0.95)', backdropFilter: 'blur(10px)', zIndex: 10, borderColor: 'var(--gohy-border)' }}>
        <div className="container">
          <div className="d-flex align-items-center gap-2 overflow-auto py-1 no-scrollbar">
            <span className="small text-secondary fw-semibold text-uppercase me-2 text-nowrap" style={{ fontSize: '0.75rem', letterSpacing: '0.06em' }}>
              Jump To:
            </span>
            {digitalMarketingServices.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="badge rounded-pill text-decoration-none px-3 py-2 text-nowrap fw-semibold border transition-all"
                style={{
                  backgroundColor: 'var(--gohy-card)',
                  color: 'var(--gohy-text-secondary)',
                  borderColor: 'var(--gohy-border)',
                  fontSize: '0.8rem'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--gohy-accent)';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--gohy-border)';
                  e.currentTarget.style.color = 'var(--gohy-text-secondary)';
                }}
              >
                {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 10 Alternating Service Sections */}
      <div className="services-alternating-container">
        {digitalMarketingServices.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={service.id}
              id={service.id}
              className="py-5 position-relative border-bottom"
              style={{
                backgroundColor: isEven ? 'var(--gohy-bg)' : 'var(--gohy-surface)',
                borderColor: 'var(--gohy-border)'
              }}
            >
              <div className="container py-4">
                <div className="row align-items-center gy-5">
                  {/* Text Column */}
                  <div className={`col-lg-6 ${isEven ? 'order-lg-1' : 'order-lg-2'}`}>
                    <div className="pe-lg-3">
                      {/* Meta Pill Row */}
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="font-monospace fw-bold" style={{ color: 'var(--gohy-accent)', fontSize: '0.95rem' }}>
                          0{index + 1} / 10
                        </span>
                        <span className="badge rounded-pill px-3 py-1"
                              style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', border: '1px solid var(--gohy-border)', fontSize: '0.78rem' }}>
                          {service.badge}
                        </span>
                        <span className="text-secondary small font-monospace">
                          &bull; {service.tagline}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h2>

                      {/* Main Description */}
                      <p className="text-secondary leading-relaxed mb-4" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                        {service.description}
                      </p>

                      {/* 6 Capabilities / Deliverables */}
                      <div className="mb-4">
                        <h4 className="small text-uppercase fw-bold text-white mb-3" style={{ letterSpacing: '0.06em', fontSize: '0.8rem' }}>
                          Deliverables & Strategy Scope:
                        </h4>
                        <div className="row g-2">
                          {service.features.map((feat, fIdx) => (
                            <div key={fIdx} className="col-sm-6">
                              <div className="d-flex align-items-start gap-2 text-secondary small py-1">
                                <i className="bi bi-check2-circle fs-6 mt-1 flex-shrink-0" style={{ color: 'var(--gohy-accent)' }}></i>
                                <span className="text-light">{feat}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA Action */}
                      <div className="pt-3">
                        <button
                          type="button"
                          className="btn btn-gohy-primary rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2 shadow"
                          onClick={() => handleConsultation(service.title)}
                        >
                          <span>Discuss {service.title} Strategy</span>
                          <i className="bi bi-arrow-right"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Visual Showcase Card Column */}
                  <div className={`col-lg-6 ${isEven ? 'order-lg-2' : 'order-lg-1'}`}>
                    <div
                      className="p-4 p-md-5 rounded-4 border position-relative overflow-hidden"
                      style={{
                        backgroundColor: 'var(--gohy-card)',
                        borderColor: 'var(--gohy-border)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.35)'
                      }}
                    >
                      {/* Glow Behind Card */}
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '-40px',
                          right: '-40px',
                          width: '200px',
                          height: '200px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, rgba(14, 173, 105, 0.12) 0%, transparent 70%)',
                          pointerEvents: 'none'
                        }}
                      />

                      {/* Card Header Bar */}
                      <div className="d-flex justify-content-between align-items-center pb-3 mb-4 border-bottom" style={{ borderColor: 'var(--gohy-border)' }}>
                        <div className="d-flex align-items-center gap-3">
                          <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                            <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                          </div>
                          <div>
                            <div className="fw-bold small" style={{ color: 'var(--gohy-text-primary)' }}>{service.title} Overview</div>
                            <div className="text-secondary small" style={{ fontSize: '0.78rem' }}>Strategic Campaign Execution</div>
                          </div>
                        </div>
                        <span className="badge rounded-pill px-3 py-1" style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', border: '1px solid var(--gohy-border)', fontSize: '0.72rem' }}>
                          {service.badge}
                        </span>
                      </div>

                      {/* Card Visual Content: 3 Core Execution Pillars */}
                      <div className="d-flex flex-column gap-3 mb-4">
                        <div className="p-3 rounded-3 border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Targeting & Audience Research</span>
                            <span className="small text-secondary" style={{ fontSize: '0.75rem' }}>Step 1</span>
                          </div>
                          <p className="text-secondary small mb-0">Identify high-intent audience segments, define negative exclusions, and align tracking.</p>
                        </div>

                        <div className="p-3 rounded-3 border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Creative Messaging & Offers</span>
                            <span className="small text-secondary" style={{ fontSize: '0.75rem' }}>Step 2</span>
                          </div>
                          <p className="text-secondary small mb-0">Compelling hooks, relevant creative formats, and focused conversion-driven copy.</p>
                        </div>

                        <div className="p-3 rounded-3 border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Optimization & Performance Review</span>
                            <span className="small text-secondary" style={{ fontSize: '0.75rem' }}>Step 3</span>
                          </div>
                          <p className="text-secondary small mb-0">Iterative budget adjustments, conversion analysis, and clear periodic reporting.</p>
                        </div>
                      </div>

                      {/* Card Footer Status */}
                      <div className="d-flex align-items-center justify-content-between pt-3 border-top small text-secondary" style={{ borderColor: 'var(--gohy-border)' }}>
                        <span className="d-flex align-items-center gap-2">
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block' }}></span>
                          Outcome-Focused Delivery
                        </span>
                        <span className="text-uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>GoHy Digitals</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. Free Marketing Audit Closing CTA */}
      <AuditCTASection onOpenConsultation={onOpenConsultation} />
    </div>
  );
}
