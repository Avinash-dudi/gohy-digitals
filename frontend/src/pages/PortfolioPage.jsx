import React, { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import { portfolioData } from '../data/portfolioData';
import CTASection from '../components/CTASection';

/**
 * PortfolioPage Component (Route: /portfolio)
 * Showcases all 9 verified projects with category filter tabs
 */
export default function PortfolioPage({ onOpenConsultation }) {
  usePageMeta(
    'Our Work — Client Projects & Proven Web Case Studies',
    'Review verified client projects delivered by GoHy Digitals across healthcare, education, hospitality, and corporate industries.'
  );

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Healthcare', 'Education', 'Events & Hospitality', 'Industrial / Corporate', 'Personal'];

  const filteredProjects = selectedCategory === 'All'
    ? portfolioData
    : portfolioData.filter((item) => {
        if (selectedCategory === 'Education') return item.category.toLowerCase().includes('education');
        if (selectedCategory === 'Healthcare') return item.category.toLowerCase().includes('healthcare') || item.category.toLowerCase().includes('dental');
        if (selectedCategory === 'Events & Hospitality') return item.category.toLowerCase().includes('events') || item.category.toLowerCase().includes('hospitality');
        if (selectedCategory === 'Industrial / Corporate') return item.category.toLowerCase().includes('industrial') || item.category.toLowerCase().includes('corporate');
        if (selectedCategory === 'Personal') return item.category.toLowerCase().includes('personal');
        return item.category === selectedCategory;
      });

  return (
    <div className="portfolio-page">
      <PageHeader
        badge="Proven Work"
        title="Our Work & Client Portfolio"
        subtitle="Explore our portfolio of successful digital platforms and web applications delivered across corporate, healthcare, education, hospitality, and personal verticals."
        breadcrumbs={[{ label: 'Our Work' }]}
      />

      <section className="portfolio-grid-section py-5">
        <div className="container">
          {/* Category Filter Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Cards Grid */}
          <div className="row g-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-lg-4 col-md-6">
                <div className="gohy-card h-100 rounded-4 overflow-hidden d-flex flex-column justify-content-between portfolio-card">
                  <div>
                    {/* Simulated visual thumbnail */}
                    <div className="project-thumbnail-wrapper p-4 d-flex align-items-center justify-content-between position-relative">
                      <div className="d-flex align-items-center gap-2">
                        <span className="window-dot red"></span>
                        <span className="window-dot yellow"></span>
                        <span className="window-dot green"></span>
                      </div>
                      <span className="badge gohy-badge-subtle small text-uppercase">{project.category}</span>
                    </div>

                    <div className="p-4">
                      <h3 className="h5 fw-bold mb-2">{project.title}</h3>
                      <p className="text-secondary small mb-3">{project.description}</p>
                      <div className="d-flex align-items-center gap-1 small mb-2">
                        <i className="bi bi-link-45deg text-accent"></i>
                        <span className="font-monospace text-secondary">{project.domain || project.url}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    <a
                      href={project.url.startsWith('http') ? project.url : `https://${project.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-gohy-outline btn-sm w-100 rounded-pill fw-semibold d-flex align-items-center justify-content-center gap-2"
                    >
                      <span>Visit Live Website</span>
                      <i className="bi bi-box-arrow-up-right small"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">No projects found for the selected category.</p>
              <button
                type="button"
                className="btn btn-gohy-outline rounded-pill btn-sm"
                onClick={() => setSelectedCategory('All')}
              >
                Reset Filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Verified Client Project Trust Note */}
      <section className="portfolio-trust-note py-4">
        <div className="container">
          <div className="p-4 rounded-4 gohy-card text-center max-w-750 mx-auto">
            <i className="bi bi-patch-check-fill text-accent fs-3 mb-2 d-inline-block"></i>
            <h4 className="h5 fw-bold mb-2">Verified Real-World Implementations</h4>
            <p className="text-secondary small mb-0">
              All portfolio projects featured are real web platforms and applications delivered for our clients. We do not invent mock clients or unverified deliverables.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title="Have a Project in Mind?"
        subtitle="Let's build a custom, high-performance web platform tailored specifically to your business."
      />
    </div>
  );
}
