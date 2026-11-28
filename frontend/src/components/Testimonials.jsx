import React from 'react';
import { testimonialsData } from '../data/testimonialsData.js';

/**
 * Testimonials Component — 5 Verified Client Reviews
 *
 * Beginner React Concepts:
 * 1. Data-Driven Declarative List:
 *    - Uses `testimonialsData.map()` to generate testimonial cards from verified data.
 * 2. Responsive 12-Column Grid:
 *    - `col-lg-4`: 3 cards per row on desktop (≥ 992px)
 *    - `col-md-6`: 2 cards per row on tablet (≥ 768px)
 *    - `col-12`: 1 card per row on mobile (< 768px)
 *    - `justify-content-center`: Centers the 2 cards on the second row for clean balance.
 * 3. Verified Authenticity:
 *    - Uses client initials in circular avatars without inventing portraits or star ratings.
 */
function Testimonials() {
  return (
    <section id="testimonials" className="py-5 testimonials-section position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
            <i className="bi bi-chat-quote-fill"></i>
            <span>Testimonials</span>
          </div>

          <h2 className="section-title fw-bold mb-3">
            What Our Clients Say
          </h2>

          <p className="section-description">
            Hear from businesses we've helped transform their digital presence
            and achieve measurable results.
          </p>
        </div>

        {/* 5 Testimonial Cards Responsive Grid */}
        <div className="row g-4 justify-content-center">
          {testimonialsData.map((item) => (
            <div className="col-lg-4 col-md-6 col-12" key={item.id}>
              <div className="testimonial-card h-100 p-4 p-xl-4 rounded-4 d-flex flex-column position-relative">
                {/* Decorative Quote Icon */}
                <div className="quote-icon mb-2">
                  <i className="bi bi-quote"></i>
                </div>

                {/* Exact Verified Quote */}
                <p className="testimonial-quote mb-4 flex-grow-1">
                  "{item.quote}"
                </p>

                {/* Client Information with Initials Avatar */}
                <div className="d-flex align-items-center gap-3 pt-3 border-top border-secondary border-opacity-10 mt-auto">
                  <div className="client-avatar rounded-circle d-flex align-items-center justify-content-center fw-bold">
                    {item.initials}
                  </div>
                  <div>
                    <h3 className="client-name fw-bold fs-6 mb-0">
                      {item.name}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
