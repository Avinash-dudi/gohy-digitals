import React from 'react';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Portfolio Component — 9 Verified Client Projects
 *
 * Beginner React Concepts:
 * 1. Component Reusability & Array.map():
 *    - We import our verified project list from `portfolioData.js`.
 *    - `portfolioData.map((project) => ...)` iterates over each item and generates
 *      an identical, beautifully styled project card.
 * 2. Unique Key Prop:
 *    - `key={project.id}` gives each card a distinct identifier for React's Virtual DOM.
 * 3. External Link Security:
 *    - All links use `target="_blank"` and `rel="noopener noreferrer"` to protect
 *      users from tab-nabbing vulnerabilities and open links in a fresh tab.
 * 4. Responsive Grid:
 *    - `col-lg-4`: 3 cards per row on desktop (≥ 992px)
 *    - `col-md-6`: 2 cards per row on tablet (≥ 768px)
 *    - `col-12`: 1 card per row on mobile (< 768px)
 */
function Portfolio() {
  return (
    <section id="portfolio" className="py-5 portfolio-section position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
            <i className="bi bi-briefcase-fill"></i>
            <span>Our Work</span>
          </div>

          <h2 className="section-title fw-bold mb-3">
            Our Recent Work
          </h2>

          <p className="section-description">
            Explore some of the digital experiences we've created for businesses
            across different industries.
          </p>
        </div>

        {/* 9 Projects Responsive Grid */}
        <div className="row g-4">
          {portfolioData.map((project) => (
            <div className="col-lg-4 col-md-6 col-12" key={project.id}>
              <div className="portfolio-card h-100 rounded-4 overflow-hidden d-flex flex-column">
                {/* CSS-Based Browser Mockup Window Preview */}
                <div className="portfolio-preview-frame p-3 border-bottom">
                  {/* Browser Header Bar */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center gap-1">
                      <span className="window-dot dot-red"></span>
                      <span className="window-dot dot-yellow"></span>
                      <span className="window-dot dot-green"></span>
                    </div>
                    {/* Domain Pill Badge */}
                    <span className="portfolio-domain-pill small font-monospace">
                      <i className="bi bi-lock-fill me-1" style={{ fontSize: '10px' }}></i>
                      {project.domain}
                    </span>
                  </div>

                  {/* Visual Preview Canvas */}
                  <div
                    className="portfolio-canvas rounded-3 p-4 d-flex flex-column align-items-center justify-content-center text-center position-relative"
                    style={{ minHeight: '140px' }}
                  >
                    {/* Themed Icon */}
                    <div
                      className="portfolio-icon-badge rounded-circle mb-2 d-flex align-items-center justify-content-center shadow-sm"
                      style={{
                        width: '52px',
                        height: '52px',
                        backgroundColor: 'var(--gohy-card)',
                        color: project.accentColor,
                        fontSize: '1.4rem',
                        border: '1px solid var(--gohy-border)',
                      }}
                    >
                      <i className={`bi ${project.icon}`}></i>
                    </div>

                    {/* Abstract UI Wireframe Lines */}
                    <div className="portfolio-wireframe-lines d-flex flex-column gap-1 w-75 opacity-50 mt-1">
                      <div
                        className="rounded"
                        style={{ height: '6px', backgroundColor: 'var(--gohy-text-secondary)', width: '60%', margin: '0 auto' }}
                      ></div>
                      <div
                        className="rounded"
                        style={{ height: '4px', backgroundColor: 'var(--gohy-border)', width: '85%', margin: '0 auto' }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-4 d-flex flex-column flex-grow-1">
                  {/* Category Pill */}
                  <div className="mb-2">
                    <span className="portfolio-category-pill">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="portfolio-title fw-bold fs-5 mb-2">
                    {project.title}
                  </h3>

                  {/* Verified Project Description */}
                  <p className="portfolio-desc mb-4 flex-grow-1">
                    {project.description}
                  </p>

                  {/* Card Footer: View Project External Link */}
                  <div className="pt-3 border-top border-secondary border-opacity-10 mt-auto">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portfolio-link d-inline-flex align-items-center gap-2 fw-semibold text-accent"
                    >
                      <span>View Project</span>
                      <i className="bi bi-arrow-up-right"></i>
                    </a>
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

export default Portfolio;
