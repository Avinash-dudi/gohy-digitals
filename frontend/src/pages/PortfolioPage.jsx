import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';
import { digitalMarketingServices, webServicesList } from '../data/servicesData';

/**
 * PortfolioPage Component (Route: /portfolio & /work)
 * Completely redesigned per user instructions:
 * - Removed all mock/fake project cards (Capra School, etc.)
 * - Showcases actual Agency Capabilities & Project Execution Methodology
 * - Digital marketing capabilities & Web development capabilities
 * - Strategy, execution, optimization, and reporting workflows
 * - Zero fabricated case studies or broken links
 */
export default function PortfolioPage({ onOpenConsultation }) {
  usePageMeta(
    'Our Work — Agency Capabilities & Project Approach',
    'Explore our digital marketing capabilities, web development engineering standards, and end-to-end execution methodology.'
  );

  const [activeTab, setActiveTab] = useState('all');

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  const projectStages = [
    {
      step: '01',
      title: 'Strategy & Growth Audit',
      description: 'We audit your existing digital footprint, active ad accounts, competitor positioning, and website bottlenecks to define exact KPIs.',
      deliverables: ['Account audit report', 'Competitor keyword & ad research', 'Conversion funnel blueprint']
    },
    {
      step: '02',
      title: 'Architecture & Creative Design',
      description: 'We craft high-converting ad copies, scroll-stopping visual concepts, responsive UI/UX wireframes, and technical software architecture.',
      deliverables: ['Ad creative assets & hooks', 'Mobile-first Figma UI designs', 'Technical stack & database schemas']
    },
    {
      step: '03',
      title: 'Execution & Quality Assurance',
      description: 'Our engineers build clean, high-performance code and our marketing specialists deploy laser-targeted Google & Meta campaigns.',
      deliverables: ['Production-ready web platform', 'Pixel & conversion tracking setup', 'Live campaign launch']
    },
    {
      step: '04',
      title: 'Optimization & Transparent Reporting',
      description: 'We continuously A/B test ad variations, refine landing page conversion velocity, and deliver clear attribution reports.',
      deliverables: ['Weekly performance dashboard', 'Continuous A/B split tests', 'Proactive scaling recommendations']
    }
  ];

  return (
    <div className="portfolio-page">
      {/* Page Header */}
      <PageHeader
        badge="Agency Capabilities"
        title="Our Work, Capabilities & Project Approach"
        subtitle="A transparent look into our digital marketing capabilities, web engineering standards, and disciplined execution methodology designed to deliver tangible business growth."
        breadcrumbs={[{ label: 'Our Work' }]}
      />

      {/* Capabilities Filter Bar */}
      <section className="py-4 border-bottom" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold transition ${activeTab === 'all' ? 'btn-gohy-primary text-white shadow-sm' : 'btn-outline-secondary'}`}
              onClick={() => setActiveTab('all')}
            >
              All Capabilities
            </button>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold transition ${activeTab === 'marketing' ? 'btn-gohy-primary text-white shadow-sm' : 'btn-outline-secondary'}`}
              onClick={() => setActiveTab('marketing')}
            >
              Digital Marketing ({digitalMarketingServices.length})
            </button>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold transition ${activeTab === 'web' ? 'btn-gohy-primary text-white shadow-sm' : 'btn-outline-secondary'}`}
              onClick={() => setActiveTab('web')}
            >
              Web Engineering ({webServicesList.length})
            </button>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-5 position-relative">
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <span className="badge rounded-pill px-3 py-1 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-stack me-1"></i> Technical & Creative Matrix
            </span>
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              What We Deliver For Clients
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              Each capability represents a dedicated, in-house technical deliverable executed to professional standards.
            </p>
          </div>

          <div className="row g-4">
            {/* Show Digital Marketing Capabilities */}
            {(activeTab === 'all' || activeTab === 'marketing') &&
              digitalMarketingServices.map((service) => (
                <div key={service.id} className="col-lg-4 col-md-6">
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between border">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span className="badge rounded-pill px-3 py-1 small"
                              style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-accent)', border: '1px solid var(--gohy-border)' }}>
                          Marketing
                        </span>
                      </div>
                      <h3 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>
                      <p className="text-secondary small leading-relaxed mb-3">
                        {service.description}
                      </p>
                      <ul className="list-unstyled small text-secondary mb-3">
                        {service.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="d-flex align-items-center gap-2 mb-1">
                            <i className="bi bi-check2 text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--gohy-border)' }}>
                      <Link to={service.path} className="small fw-semibold text-decoration-none" style={{ color: 'var(--gohy-accent)' }}>
                        Details &rarr;
                      </Link>
                      <button
                        type="button"
                        onClick={handleAuditClick}
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1"
                        style={{ fontSize: '0.78rem' }}
                      >
                        Discuss Project
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            {/* Show Web Development Capabilities */}
            {(activeTab === 'all' || activeTab === 'web') &&
              webServicesList.map((service) => (
                <div key={service.id} className="col-lg-4 col-md-6">
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between border">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span className="badge rounded-pill px-3 py-1 small"
                              style={{ backgroundColor: 'var(--gohy-surface)', color: '#38bdf8', border: '1px solid var(--gohy-border)' }}>
                          Engineering
                        </span>
                      </div>
                      <h3 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>
                      <p className="text-secondary small leading-relaxed mb-3">
                        {service.description}
                      </p>
                      <ul className="list-unstyled small text-secondary mb-3">
                        {service.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="d-flex align-items-center gap-2 mb-1">
                            <i className="bi bi-check2 text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--gohy-border)' }}>
                      <Link to={service.path} className="small fw-semibold text-decoration-none" style={{ color: 'var(--gohy-accent)' }}>
                        Details &rarr;
                      </Link>
                      <button
                        type="button"
                        onClick={handleAuditClick}
                        className="btn btn-sm btn-outline-secondary rounded-pill px-3 py-1"
                        style={{ fontSize: '0.78rem' }}
                      >
                        Discuss Project
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* How We Approach Projects — 4-Stage Methodology */}
      <section className="py-5 position-relative border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <span className="badge rounded-pill px-3 py-1 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-diagram-3 me-1"></i> Structured Methodology
            </span>
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              How We Approach Every Project
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              From the initial technical audit to post-launch optimization, our step-by-step process ensures predictable quality and measurable impact.
            </p>
          </div>

          <div className="row g-4">
            {projectStages.map((stage) => (
              <div key={stage.step} className="col-lg-6">
                <div className="gohy-card h-100 p-4 p-md-5 rounded-4 border">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="display-6 fw-extrabold font-monospace" style={{ color: 'var(--gohy-accent)' }}>
                      {stage.step}
                    </span>
                    <h3 className="h4 fw-bold mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-secondary leading-relaxed mb-4">
                    {stage.description}
                  </p>
                  <div>
                    <h4 className="h6 text-uppercase small fw-bold text-secondary mb-2" style={{ fontSize: '0.75rem', letterSpacing: '0.06em' }}>
                      Key Deliverables:
                    </h4>
                    <div className="d-flex flex-wrap gap-2">
                      {stage.deliverables.map((item, idx) => (
                        <span key={idx} className="badge rounded-pill px-3 py-2 small"
                              style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-text-secondary)', border: '1px solid var(--gohy-border)' }}>
                          <i className="bi bi-check-circle me-1 text-success"></i> {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title="Have a Project in Mind?"
        subtitle="Let's discuss your marketing goals, web infrastructure needs, or audit your existing campaigns to uncover untapped opportunities."
      />
    </div>
  );
}