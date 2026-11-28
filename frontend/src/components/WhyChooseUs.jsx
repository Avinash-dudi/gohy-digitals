import React from 'react';

/**
 * WhyChooseUs Component
 *
 * Beginner React Concepts:
 * 1. Data-Driven JSX Rendering (Array.map):
 *    - Instead of duplicating the same HTML structure 3 times, we store the
 *      features in a JavaScript array of objects and use `features.map()`.
 *    - Each rendered item must have a unique `key` prop so React can efficiently
 *      track and update elements.
 * 2. Bootstrap 5 Responsive Grid:
 *    - `row g-4`: Creates a grid row with 1.5rem (24px) gutter spacing between columns.
 *    - `col-lg-4 col-md-6 col-12`:
 *      - On large screens (≥ 992px): 3 columns per row (12 / 4 = 3 columns).
 *      - On medium screens (≥ 768px): 2 columns per row (12 / 6 = 2 columns).
 *      - On mobile (< 768px): 1 stacked column (12 / 12 = full width).
 * 3. Theme Variable Integration:
 *    - All background, text, and border colors automatically adapt to Dark & Light Modes.
 */
function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: 'bi-gear-wide-connected',
      title: 'Tailored Digital Solutions',
      description:
        'Digital solutions designed around your business goals and requirements.',
    },
    {
      id: 2,
      icon: 'bi-laptop',
      title: 'Modern Web Development',
      description:
        'Professional, responsive and user-friendly websites built with modern technologies.',
    },
    {
      id: 3,
      icon: 'bi-graph-up-arrow',
      title: 'Digital Growth Strategies',
      description:
        'Creative digital marketing strategies to improve your online presence and reach your target audience.',
    },
  ];

  return (
    <section id="features" className="py-5 features-section position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
            <i className="bi bi-stars"></i>
            <span>Why Choose Us</span>
          </div>

          <h2 className="section-title fw-bold mb-3">
            Why Choose GoHy Digitals?
          </h2>

          <p className="section-description">
            We combine creativity, technology and digital strategy to help businesses
            build a stronger digital presence.
          </p>
        </div>

        {/* 3-Column Responsive Features Grid */}
        <div className="row g-4 justify-content-center">
          {features.map((feature) => (
            <div className="col-lg-4 col-md-6 col-12" key={feature.id}>
              <div className="gohy-feature-card h-100 p-4 p-xl-5 rounded-4 d-flex flex-column">
                {/* Feature Icon */}
                <div className="feature-icon-wrapper mb-4">
                  <i className={`bi ${feature.icon}`}></i>
                </div>

                {/* Feature Title */}
                <h3 className="feature-card-title fw-bold fs-4 mb-3">
                  {feature.title}
                </h3>

                {/* Feature Description */}
                <p className="feature-card-desc mb-0 flex-grow-1">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
