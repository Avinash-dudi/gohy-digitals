import React, { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import { techStackData } from '../data/techStackData';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';

/**
 * TechnologiesPage Component (Route: /technologies)
 * Categorized technology stack with verified tools and capabilities
 */
export default function TechnologiesPage({ onOpenConsultation }) {
  usePageMeta(
    'Technologies We Master — Frontend, Backend & Cloud Tools',
    'Explore the modern technology stack utilized by GoHy Digitals: React, Next.js, Bootstrap, Node.js, and cloud platforms.'
  );

  const [activeTab, setActiveTab] = useState(techStackData[0]?.category || 'Frontend');

  return (
    <div className="technologies-page">
      <PageHeader
        badge="Modern Tech Stack"
        title="Technologies & Frameworks We Master"
        subtitle="We build with robust, industry-standard tools and modern frameworks. Our stack is chosen for speed, reliability, maintainability, and enterprise-grade security."
        breadcrumbs={[{ label: 'Technologies' }]}
      />

      <section className="tech-stack-section py-5">
        <div className="container">
          {/* Category Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {techStackData.map((group, idx) => (
              <button
                key={idx}
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-2 fw-semibold filter-pill ${activeTab === group.category ? 'active' : ''}`}
                onClick={() => setActiveTab(group.category)}
              >
                {group.category}
              </button>
            ))}
          </div>

          {/* Active Category Display */}
          {techStackData
            .filter((group) => group.category === activeTab)
            .map((group, groupIdx) => (
              <div key={`${activeTab}-${groupIdx}`} className="active-category-container card-filter-enter">
                <div className="text-center mb-4">
                  <div className="d-inline-flex align-items-center gap-2 mb-2">
                    <i className={`bi ${group.icon || 'bi-stack'} text-accent fs-3`}></i>
                    <h2 className="h4 fw-bold mb-0">{group.category}</h2>
                  </div>
                  <p className="text-secondary small max-w-650 mx-auto">
                    {group.description || 'Verified tooling utilized across our client web platforms and production deployments.'}
                  </p>
                </div>

                <div className="row g-3">
                  {(group.skills || group.technologies || []).map((tech, techIdx) => (
                    <div key={techIdx} className="col-lg-3 col-md-4 col-sm-6">
                      <Reveal delay={(techIdx % 4) * 50} className="h-100">
                        <div className="gohy-card p-3 rounded-3 text-center h-100 d-flex flex-column align-items-center justify-content-center tech-card-item">
                          <div className="tech-icon-box mb-2">
                            <i className="bi bi-cpu text-accent fs-4"></i>
                          </div>
                          <div className="fw-semibold small">{tech}</div>
                          <span className="badge gohy-badge-subtle extra-small mt-1">Verified Tool</span>
                        </div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Technology Principles Banner */}
      <section className="tech-principles-section py-5 my-4">
        <div className="container">
          <div className="gohy-card p-4 p-md-5 rounded-4">
            <div className="row g-4 align-items-center">
              <div className="col-lg-6">
                <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                  <i className="bi bi-check2-circle me-1"></i> Engineering Principles
                </span>
                <h3 className="display-6 fw-bold mb-3">The Right Tool for the Specific Problem</h3>
                <p className="text-secondary mb-3">
                  We don't chase fleeting software trends. We select battle-tested, high-performance frameworks with strong ecosystem support to provide long-term stability and effortless maintenance for our clients.
                </p>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 small">
                    <i className="bi bi-lightning-charge-fill text-accent"></i>
                    <span>Optimized page speeds and tuned Core Web Vitals</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 small">
                    <i className="bi bi-shield-check text-accent"></i>
                    <span>Hardened security protocols and strict data privacy standards</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 small">
                    <i className="bi bi-phone-fill text-accent"></i>
                    <span>Flawless cross-browser and mobile device compatibility</span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="code-window p-3 rounded-3 shadow-lg">
                  <div className="code-window-header d-flex align-items-center gap-2 pb-2 mb-3 border-bottom border-secondary border-opacity-25">
                    <span className="window-dot dot-red"></span>
                    <span className="window-dot dot-yellow"></span>
                    <span className="window-dot dot-green"></span>
                    <span className="small text-muted font-monospace ms-2">production-build.js</span>
                  </div>
                  <pre className="text-success small mb-0 font-monospace">
{`// Modern React + Vite Architecture
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Verified Performance Metrics
const metrics = {
  mobileResponsiveness: '100%',
  coreWebVitals: 'Excellent',
  seoOptimization: 'Ready',
  productionBundle: 'Minified'
};

console.log('GoHy Digitals: Built for Performance');`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title="Discuss Your Technical Requirements"
        subtitle="Our technical architects can guide you on the optimal technology stack for your upcoming project."
      />
    </div>
  );
}
