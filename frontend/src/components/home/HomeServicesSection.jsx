import React from 'react';
import { Link } from 'react-router-dom';
import { digitalMarketingServices } from '../../data/servicesData';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Homepage Digital Marketing Section (#services)
 * Clean, spacious, border-minimal service cards with subtle hover depth and a
 * balanced 2-column strategy spotlight card.
 */
export default function HomeServicesSection({ onOpenConsultation }) {
  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="services" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-700 mb-5">
            <SectionEyebrow label="Core Capabilities" />
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
              Digital Marketing Services Designed to Convert Attention Into Revenue
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              From paid acquisition and creative campaigns to audits, landing pages, and analytics, our focus is on helping businesses attract relevant audiences and build sustainable growth.
            </p>
          </div>
        </Reveal>

        {/* 10 Services Grid + 2-Col Strategy Spotlight Card */}
        <div className="row g-4">
          {digitalMarketingServices.map((service, idx) => (
            <div key={service.id} className="col-lg-4 col-md-6">
              <Reveal delay={(idx % 3) * 65} className="h-100">
                <Link to={service.path} className="text-decoration-none d-block h-100">
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span className="small font-monospace text-secondary opacity-75" style={{ fontSize: '0.75rem' }}>
                          {service.num}
                        </span>
                      </div>

                      <h3 className="h5 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>

                      <p className="text-secondary small mb-4 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="d-flex align-items-center justify-content-between pt-2">
                      <span className="small fw-semibold d-inline-flex align-items-center gap-1" style={{ color: 'var(--gohy-accent)' }}>
                        <span>Learn More</span>
                        <i className="bi bi-arrow-right card-arrow"></i>
                      </span>
                      <i className="bi bi-arrow-up-right small text-secondary card-arrow-diag"></i>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </div>
          ))}

          {/* Balanced Strategy Spotlight Card */}
          <div className="col-lg-8 col-md-12">
            <Reveal delay={130} className="h-100">
              <div
                className="gohy-card h-100 p-4 p-md-5 rounded-4 d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-4"
                style={{
                  background: 'linear-gradient(135deg, rgba(22, 29, 38, 0.92) 0%, rgba(14, 173, 105, 0.09) 100%)',
                }}
              >
                <div style={{ maxWidth: '480px' }}>
                  <SectionEyebrow label="Custom Growth Strategy" className="mb-2" />
                  <h3 className="h4 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                    Not Sure Which Channels Will Deliver the Highest ROI?
                  </h3>
                  <p className="text-secondary small mb-0 leading-relaxed">
                    Get a complimentary audit of your existing campaigns, tracking setup, and conversion funnel — with clear next steps tailored to your budget.
                  </p>
                </div>
                <div className="flex-shrink-0 w-100 w-md-auto">
                  <button
                    type="button"
                    onClick={handleAuditClick}
                    className="btn btn-gohy-primary rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-2 shadow-sm w-100 w-md-auto text-nowrap"
                  >
                    <span>Book a Free Audit</span>
                    <i className="bi bi-arrow-right card-arrow"></i>
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Bottom Link to Full Matrix */}
        <div className="text-center mt-5 pt-2">
          <Link to="/digital-marketing-services" className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2">
            <span>Explore All 10 Marketing Services</span>
            <i className="bi bi-arrow-right card-arrow"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
