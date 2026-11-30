import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { digitalMarketingServices, webServicesList } from '../data/servicesData';

/**
 * Modern Agency Services Component — Jathin Media Dual-Category Architecture
 * Displays Digital Marketing (10 services) and Web Services (5 services)
 * with category filtering tabs, rich feature bullets, and direct CTAs.
 */
export default function Services({ onOpenConsultation }) {
  const [activeCategory, setActiveCategory] = useState('marketing');

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="services" className="services-section py-5 position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '720px' }}>
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <i className="bi bi-gear-wide-connected" style={{ color: 'var(--gohy-accent)' }}></i>
            <span className="small fw-semibold text-uppercase" style={{ letterSpacing: '0.06em', fontSize: '0.78rem' }}>
              Dual Agency Capabilities
            </span>
          </div>

          <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Solutions Engineered for Growth
          </h2>

          <p className="text-secondary leading-relaxed mb-4">
            We unite performance marketing with modern web engineering to attract qualified audiences and convert visitors into loyal clients.
          </p>

          {/* Category Toggle Tabs */}
          <div className="d-inline-flex p-1 rounded-pill border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold transition ${activeCategory === 'marketing' ? 'btn-gohy-primary text-white shadow-sm' : 'text-secondary'}`}
              onClick={() => setActiveCategory('marketing')}
            >
              <i className="bi bi-megaphone me-2"></i>
              Digital Marketing ({digitalMarketingServices.length})
            </button>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold transition ${activeCategory === 'web' ? 'btn-gohy-primary text-white shadow-sm' : 'text-secondary'}`}
              onClick={() => setActiveCategory('web')}
            >
              <i className="bi bi-laptop me-2"></i>
              Web Services ({webServicesList.length})
            </button>
          </div>
        </div>

        {/* Digital Marketing Grid */}
        {activeCategory === 'marketing' && (
          <div>
            <div className="row g-4">
              {digitalMarketingServices.map((service) => (
                <div className="col-lg-4 col-md-6" key={service.id}>
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between position-relative">
                    <div>
                      {/* Top Bar with Icon & Badge */}
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="feature-icon-wrapper">
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span className="badge rounded-pill px-3 py-1 small" style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-text-secondary)', border: '1px solid var(--gohy-border)' }}>
                          {service.badge}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h3 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-secondary small mb-3 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features List */}
                      <ul className="list-unstyled small text-secondary mb-4">
                        {service.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="d-flex align-items-start gap-2 mb-2">
                            <i className="bi bi-check2 text-accent mt-1" style={{ color: 'var(--gohy-accent)' }}></i>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom CTA & Link */}
                    <div className="pt-3 border-top d-flex align-items-center justify-content-between" style={{ borderColor: 'var(--gohy-border)' }}>
                      <Link
                        to={service.path}
                        className="small fw-semibold text-decoration-none"
                        style={{ color: 'var(--gohy-accent)' }}
                      >
                        Explore Details &rarr;
                      </Link>
                      <button
                        type="button"
                        onClick={handleAuditClick}
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1"
                        style={{ fontSize: '0.78rem' }}
                      >
                        Discuss Project
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-5">
              <Link to="/digital-marketing" className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold">
                View Full Digital Marketing Matrix <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        )}

        {/* Web Services Grid */}
        {activeCategory === 'web' && (
          <div>
            <div className="row g-4 justify-content-center">
              {webServicesList.map((service) => (
                <div className="col-lg-4 col-md-6" key={service.id}>
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between position-relative">
                    <div>
                      {/* Top Bar with Icon & Badge */}
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="feature-icon-wrapper">
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span className="badge rounded-pill px-3 py-1 small" style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-text-secondary)', border: '1px solid var(--gohy-border)' }}>
                          {service.badge}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h3 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-secondary small mb-3 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features List */}
                      <ul className="list-unstyled small text-secondary mb-4">
                        {service.features.slice(0, 3).map((feat, idx) => (
                          <li key={idx} className="d-flex align-items-start gap-2 mb-2">
                            <i className="bi bi-check2 text-accent mt-1" style={{ color: 'var(--gohy-accent)' }}></i>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom CTA & Link */}
                    <div className="pt-3 border-top d-flex align-items-center justify-content-between" style={{ borderColor: 'var(--gohy-border)' }}>
                      <Link
                        to={service.path}
                        className="small fw-semibold text-decoration-none"
                        style={{ color: 'var(--gohy-accent)' }}
                      >
                        Explore Details &rarr;
                      </Link>
                      <button
                        type="button"
                        onClick={handleAuditClick}
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1"
                        style={{ fontSize: '0.78rem' }}
                      >
                        Discuss Project
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-5">
              <Link to="/web-services" className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold">
                View Full Web Engineering Offerings <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}