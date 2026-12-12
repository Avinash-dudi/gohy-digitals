import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';
import Reveal from '../components/Reveal';
import SectionEyebrow from '../components/SectionEyebrow';
import { digitalMarketingServices, webServicesList } from '../data/servicesData';

/**
 * PortfolioPage Component (Route: /portfolio & /work)
 * Clean, spacious capability matrix & methodology showcase with minimal borders,
 * diffused hover depth, and smooth tab transitions.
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

  const visibleCapabilities = [
    ...(activeTab === 'all' || activeTab === 'marketing'
      ? digitalMarketingServices.map((s) => ({ ...s, typeLabel: 'Marketing', badgeColor: 'var(--gohy-accent)' }))
      : []),
    ...(activeTab === 'all' || activeTab === 'web'
      ? webServicesList.map((s) => ({ ...s, typeLabel: 'Engineering', badgeColor: '#38bdf8' }))
      : [])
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
              className={`btn rounded-pill px-4 py-2 fw-semibold filter-pill ${activeTab === 'all' ? 'active shadow-sm' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Capabilities
            </button>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold filter-pill ${activeTab === 'marketing' ? 'active shadow-sm' : ''}`}
              onClick={() => setActiveTab('marketing')}
            >
              Digital Marketing ({digitalMarketingServices.length})
            </button>
            <button
              type="button"
              className={`btn rounded-pill px-4 py-2 fw-semibold filter-pill ${activeTab === 'web' ? 'active shadow-sm' : ''}`}
              onClick={() => setActiveTab('web')}
            >
              Web Engineering ({webServicesList.length})
            </button>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-bg)' }}>
        <div className="container py-3">
          <Reveal>
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
              <SectionEyebrow label="Technical & Creative Matrix" centered />
              <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                What We Deliver For Clients
              </h2>
              <p className="text-secondary leading-relaxed mb-0">
                Each capability represents a dedicated, in-house technical deliverable executed to professional standards.
              </p>
            </div>
          </Reveal>

          <div key={activeTab} className="row g-4 card-filter-enter">
            {visibleCapabilities.map((service, idx) => (
              <div key={`${service.typeLabel}-${service.id}`} className="col-lg-4 col-md-6">
                <Reveal delay={(idx % 3) * 60} className="h-100">
                  <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                          <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                        </div>
                        <span
                          className="small fw-semibold text-uppercase"
                          style={{ color: service.badgeColor, fontSize: '0.72rem', letterSpacing: '0.08em' }}
                        >
                          {service.typeLabel}
                        </span>
                      </div>
                      <h3 className="h5 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h3>
                      <p className="text-secondary small leading-relaxed mb-3">
                        {service.description}
                      </p>
                      <ul className="list-unstyled small text-secondary mb-4">
                        {service.features.slice(0, 3).map((f, i) => (
                          <li key={i} className="d-flex align-items-center gap-2 mb-1">
                            <i className="bi bi-check2 text-accent" style={{ color: 'var(--gohy-accent)' }}></i>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 d-flex justify-content-between align-items-center">
                      <Link to={service.path} className="small fw-semibold text-decoration-none d-inline-flex align-items-center gap-1" style={{ color: 'var(--gohy-accent)' }}>
                        <span>Details</span>
                        <i className="bi bi-arrow-right card-arrow"></i>
                      </Link>
                      <button
                        type="button"
                        onClick={handleAuditClick}
                        className="btn btn-sm btn-gohy-outline rounded-pill px-3 py-1"
                        style={{ fontSize: '0.78rem' }}
                      >
                        Discuss Project
                      </button>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Approach Projects — 4-Stage Methodology */}
      <section className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
        <div className="container py-3">
          <Reveal>
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
              <SectionEyebrow label="Structured Methodology" centered />
              <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                How We Approach Every Project
              </h2>
              <p className="text-secondary leading-relaxed mb-0">
                From the initial technical audit to post-launch optimization, our step-by-step process ensures predictable quality and measurable impact.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {projectStages.map((stage, idx) => (
              <div key={stage.step} className="col-lg-6">
                <Reveal delay={(idx % 2) * 75} className="h-100">
                  <div className="gohy-card h-100 p-4 p-md-5 rounded-4">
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
                      <h4 className="h6 text-uppercase small fw-bold text-secondary mb-2" style={{ fontSize: '0.74rem', letterSpacing: '0.08em' }}>
                        Key Deliverables
                      </h4>
                      <div className="d-flex flex-wrap gap-2">
                        {stage.deliverables.map((item, dIdx) => (
                          <span key={dIdx} className="badge rounded-pill px-3 py-2 small"
                                style={{ backgroundColor: 'rgba(14, 173, 105, 0.08)', color: 'var(--gohy-text-secondary)' }}>
                            <i className="bi bi-check-circle me-1 text-success"></i> {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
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
