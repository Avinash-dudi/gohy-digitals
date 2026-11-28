import React from 'react';
import { techStackData } from '../data/techStackData.js';

/**
 * TechStack Component — Categorized Technologies Showcase
 *
 * Beginner React Concepts:
 * 1. Nested Array Mapping:
 *    - The outer `techStackData.map((category) => ...)` renders a card for each category.
 *    - The inner `category.skills.map((skill, index) => ...)` renders the individual technology
 *      badges inside that category card.
 * 2. Responsive 12-Column Grid:
 *    - `col-lg-4`: 3 category cards per row on desktop (≥ 992px).
 *    - `col-md-6`: 2 category cards per row on tablet (≥ 768px).
 *    - `col-12`: 1 category card per row on mobile (< 768px).
 * 3. Section Anchor:
 *    - `id="technologies"` links smoothly to the Navbar "Technologies" link.
 */
function TechStack() {
  return (
    <section id="technologies" className="py-5 tech-section position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
            <i className="bi bi-stack"></i>
            <span>Tech Stack</span>
          </div>

          <h2 className="section-title fw-bold mb-3">
            Technologies We Master
          </h2>

          <p className="section-description">
            From modern frontend libraries and enterprise backend frameworks to
            scalable databases and cloud infrastructure, we build with reliable tools.
          </p>
        </div>

        {/* 6 Category Cards Grid (3 Desktop, 2 Tablet, 1 Mobile) */}
        <div className="row g-4">
          {techStackData.map((category) => (
            <div className="col-lg-4 col-md-6 col-12" key={category.id}>
              <div className="gohy-tech-card h-100 p-4 p-xl-4 rounded-4 d-flex flex-column">
                {/* Category Header */}
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="tech-category-icon">
                    <i className={`bi ${category.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="tech-category-title fw-bold fs-5 mb-0">
                      {category.category}
                    </h3>
                  </div>
                </div>

                {/* Category Brief Description */}
                <p className="tech-category-desc small mb-4">
                  {category.description}
                </p>

                {/* Technology Badges (Nested Array Map) */}
                <div className="tech-badges-wrapper d-flex flex-wrap gap-2 mt-auto pt-3 border-top border-secondary border-opacity-10">
                  {category.skills.map((skill, index) => (
                    <span className="tech-pill" key={index}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStack;
