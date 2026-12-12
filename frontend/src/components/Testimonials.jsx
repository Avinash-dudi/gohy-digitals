import React from 'react';
import { testimonialsData } from '../data/testimonialsData.js';
import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';

/**
 * Testimonials Component — 5 Verified Client Reviews
 * Clean, border-minimal editorial cards with subtle depth and smooth reveal.
 */
function Testimonials() {
  return (
    <section id="testimonials" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <SectionEyebrow label="Client Feedback" centered />

            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              What Our Clients Say
            </h2>

            <p className="text-secondary leading-relaxed mb-0">
              Hear from businesses we've helped strengthen their digital presence and generate qualified enquiries.
            </p>
          </div>
        </Reveal>

        {/* 5 Testimonial Cards Responsive Grid */}
        <div className="row g-4 justify-content-center">
          {testimonialsData.map((item, idx) => (
            <div className="col-lg-4 col-md-6 col-12" key={item.id}>
              <Reveal delay={(idx % 3) * 65} className="h-100">
                <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between position-relative">
                  <div>
                    <div className="quote-icon mb-3">
                      <i className="bi bi-quote"></i>
                    </div>

                    <p className="text-secondary small leading-relaxed mb-4">
                      "{item.quote}"
                    </p>
                  </div>

                  <div className="d-flex align-items-center gap-3 pt-2 mt-auto">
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
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
