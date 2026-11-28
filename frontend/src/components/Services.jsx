import React from 'react';
import { servicesData } from '../data/servicesData.js';

/**
 * Services Component — 6 Core Digital Agency Offerings
 *
 * Beginner React Concepts:
 * 1. Data-Driven Component Architecture:
 *    - All service content is imported from `servicesData.js` and rendered via `Array.map()`.
 * 2. Bootstrap 5 12-Column Responsive Grid:
 *    - `col-lg-4`: 3 cards per row on desktop (≥ 992px)
 *    - `col-md-6`: 2 cards per row on tablet (≥ 768px)
 *    - `col-12`: 1 card per row on mobile (< 768px)
 *    - `h-100`: Guarantees all cards in a row have identical matching heights.
 * 3. Section Anchor ID:
 *    - `id="services"` links directly to the "Services" anchor in the Navbar.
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

        {/* 6 Services Responsive Grid (3 Desktop, 2 Tablet, 1 Mobile) */}
        <div className="row g-4">
          {servicesData.map((service) => (
            <div className="col-lg-4 col-md-6 col-12" key={service.id}>
              <div className="service-card h-100 p-4 p-xl-5 rounded-4 d-flex flex-column position-relative">
                {/* Service Icon */}
                <div className="service-icon-wrapper mb-4">
                  <i className={`bi ${service.icon}`}></i>
                </div>

                {/* Service Title */}
                <h3 className="service-card-title fw-bold fs-4 mb-3">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="service-card-desc mb-0 flex-grow-1">
                  {service.description}
                </p>

                {/* Subtle Decorative Accent Highlight */}
                <div className="service-accent-bar mt-4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
