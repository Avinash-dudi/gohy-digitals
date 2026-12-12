import React from 'react';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * Industries We Serve Section (#industries)
 * 10 industry category cards in a 5-column responsive grid with smooth icon inversion.
 */
export default function IndustriesSection() {
  const industries = [
    { title: 'Healthcare', icon: 'bi-hospital' },
    { title: 'Real Estate', icon: 'bi-building' },
    { title: 'Education', icon: 'bi-mortarboard' },
    { title: 'IT Companies', icon: 'bi-laptop' },
    { title: 'Interiors', icon: 'bi-house-gear' },
    { title: 'Hotels', icon: 'bi-cup-hot' },
    { title: 'Event Management', icon: 'bi-calendar-event' },
    { title: 'Training Institutes', icon: 'bi-book' },
    { title: 'Health & Beauty', icon: 'bi-stars' }
  ];

  return (
    <section id="industries" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-700 mb-5">
            <SectionEyebrow label="Industries We Serve" />
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.2' }}>
              Marketing That Works Across Every Industry
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              From healthcare and real estate to hotels, events, and education — we deliver tailored marketing, creative, and web services designed around how your industry actually wins customers.
            </p>
          </div>
        </Reveal>

        {/* 10 Industry Tiles (5 Columns on Desktop) */}
        <div className="row g-3 row-cols-2 row-cols-sm-3 row-cols-lg-5">
          {industries.map((ind, idx) => (
            <div className="col" key={idx}>
              <Reveal delay={(idx % 5) * 50} className="h-100">
                <div className="gohy-card p-4 rounded-4 text-center h-100 d-flex flex-column align-items-center justify-content-center">
                  <div className="feature-icon-wrapper industry-icon-wrapper mb-3" style={{ width: '48px', height: '48px' }}>
                    <i className={`bi ${ind.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                  </div>
                  <span className="fw-bold small text-white">
                    {ind.title}
                  </span>
                </div>
              </Reveal>
            </div>
          ))}

          {/* 10th Tile: & More */}
          <div className="col">
            <Reveal delay={200} className="h-100">
              <div
                className="gohy-card h-100 p-4 rounded-4 text-center d-flex flex-column align-items-center justify-content-center"
                style={{ background: 'linear-gradient(145deg, rgba(14, 173, 105, 0.08), rgba(19, 25, 32, 0.85))' }}
              >
                <span className="h4 fw-extrabold mb-1" style={{ color: 'var(--gohy-accent)', fontFamily: 'var(--font-heading)' }}>
                  &amp; more
                </span>
                <span className="extra-small text-secondary" style={{ fontSize: '0.75rem' }}>
                  Don’t see yours? We work with it too.
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
