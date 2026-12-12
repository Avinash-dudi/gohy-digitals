import React from 'react';
import { Link } from 'react-router-dom';
import { webServicesList } from '../../data/servicesData';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Homepage Web Services Section (#web-services)
 * Displays 8 web engineering capabilities in an airy, border-minimal 4-column grid.
 */
export default function HomeWebServicesSection() {
  return (
    <section id="web-services" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-bg)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-700 mb-5">
            <SectionEyebrow label="Web & Digital Engineering" />
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
              More Than Marketing — We Build the Web Experiences Behind the Growth
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              Great ad campaigns need great destinations. We engineer high-performance websites, custom web apps, and conversion funnels that turn clicks into clients.
            </p>
          </div>
        </Reveal>

        {/* 8 Web Services Grid */}
        <div className="row g-4">
          {webServicesList.map((service, idx) => (
            <div key={service.id} className="col-lg-3 col-md-6">
              <Reveal delay={(idx % 4) * 60} className="h-100">
                <Link to={service.path} className="text-decoration-none d-block h-100">
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="feature-icon-wrapper" style={{ width: '46px', height: '46px' }}>
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span className="small font-monospace text-secondary opacity-75" style={{ fontSize: '0.75rem' }}>
                          {service.num}
                        </span>
                      </div>

                      <h3 className="h6 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>

                      <p className="text-secondary small mb-4 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="d-flex align-items-center justify-content-between pt-2">
                      <span className="small fw-semibold d-inline-flex align-items-center gap-1" style={{ color: 'var(--gohy-accent)', fontSize: '0.82rem' }}>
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
        </div>

        {/* Bottom Link to Full Web Services */}
        <div className="text-center mt-5 pt-2">
          <Link to="/web-services" className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2">
            <span>Explore All 8 Web Engineering Services</span>
            <i className="bi bi-arrow-right card-arrow"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
