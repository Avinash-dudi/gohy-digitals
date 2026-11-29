import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/servicesData.js';

/**
 * Services Component — 6 Core Digital Agency Offerings
 * Provides direct multi-page links to each individual service detail page
 */
function Services() {
  return (
    <section id="services" className="py-5 services-section position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
            <i className="bi bi-gear-wide-connected"></i>
            <span>Our Services</span>
          </div>

          <h2 className="section-title fw-bold mb-3">
            Services We Provide
          </h2>

          <p className="section-description">
            Comprehensive digital solutions tailored to elevate your business,
            strengthen your online visibility, and drive sustainable growth.
          </p>
        </div>

        {/* 6 Services Responsive Grid */}
        <div className="row g-4">
          {servicesData.map((service) => (
            <div className="col-lg-4 col-md-6 col-12" key={service.id}>
              <div className="service-card h-100 p-4 p-xl-5 rounded-4 d-flex flex-column justify-content-between position-relative">
                <div>
                  {/* Service Icon */}
                  <div className="service-icon-wrapper mb-4">
                    <i className={`bi ${service.icon}`}></i>
                  </div>

                  {/* Service Title */}
                  <h3 className="service-card-title fw-bold fs-4 mb-3">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="service-card-desc mb-3">
                    {service.description}
                  </p>
                </div>

                <div>
                  <Link
                    to={service.path}
                    className="btn btn-outline-success btn-sm rounded-pill fw-semibold mt-2"
                  >
                    View Service Details <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                  <div className="service-accent-bar mt-4"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
