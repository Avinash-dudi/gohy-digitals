import React from 'react';
import { Link } from 'react-router-dom';
import { digitalMarketingServices } from '../../data/servicesData';

/**
 * Homepage Digital Marketing Section (#services) — Exact Jathin Media Parity
 * Displays all 10 core marketing capabilities in a 3-column card grid.
 */
export default function HomeServicesSection() {
  return (
    <section id="services" className="py-5 py-lg-6 position-relative border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <div className="max-w-700 mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block' }}></span>
            <span className="small fw-semibold text-uppercase tracking-wider" style={{ letterSpacing: '0.12em', fontSize: '0.75rem', color: 'var(--gohy-accent)' }}>
              Core Capabilities
            </span>
          </div>
          <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
            Digital Marketing Services Designed to Convert Attention Into Revenue
          </h2>
          <p className="text-secondary leading-relaxed mb-0">
            From paid acquisition and creative campaigns to audits, landing pages, and analytics, our focus is on helping businesses attract relevant audiences and build sustainable growth.
          </p>
        </div>

        {/* 10 Services Grid (3 Columns) */}
        <div className="row g-4">
          {digitalMarketingServices.map((service) => (
            <div key={service.id} className="col-lg-4 col-md-6">
              <Link to={service.path} className="text-decoration-none d-block h-100">
                <div className="gohy-card h-100 p-4 rounded-4 border d-flex flex-column justify-content-between transition">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="feature-icon-wrapper" style={{ width: '46px', height: '46px' }}>
                        <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                      </div>
                      <span className="small font-monospace text-secondary" style={{ fontSize: '0.75rem' }}>
                        {service.num}
                      </span>
                    </div>

                    <h3 className="h5 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                      {service.title}
                    </h3>

                    <p className="text-secondary small mb-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-top d-flex align-items-center justify-content-between" style={{ borderColor: 'var(--gohy-border)' }}>
                    <span className="small fw-semibold" style={{ color: 'var(--gohy-accent)' }}>
                      Explore Service &rarr;
                    </span>
                    <i className="bi bi-arrow-up-right small text-secondary"></i>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Link to Full Matrix */}
        <div className="text-center mt-5">
          <Link to="/digital-marketing-services" className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold">
            <span>Explore All 10 Marketing Services</span>
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}