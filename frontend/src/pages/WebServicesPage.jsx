import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import { webServicesList } from '../data/servicesData';
import AuditCTASection from '../components/home/AuditCTASection';
import Reveal from '../components/Reveal';

/**
 * WebServicesPage Component (Route: /web-services)
 * Features sticky sub-navigation jump bar and 8 alternating web service sections
 * with clean, border-minimal architectural showcase panels.
 */
export default function WebServicesPage({ onOpenConsultation }) {
  usePageMeta(
    'Web Engineering & Digital Architecture Services',
    'Custom websites, modern web applications, e-commerce platforms, and UI/UX design built for speed, responsiveness, and conversion.'
  );

  const handleConsultation = () => {
    if (onOpenConsultation) {
      onOpenConsultation();
    }
  };

  return (
    <div className="web-services-page">
      {/* 1. Page Header */}
      <PageHeader
        badge="Engineering & Web Architecture"
        title="Websites and Web Apps Built to Look Premium and Perform"
        subtitle="We build high-performance websites, conversion-focused landing pages, intuitive UI/UX designs, and scalable digital applications engineered around your business objectives."
        breadcrumbs={[{ label: 'Web Services' }]}
      />

      {/* 2. Quick Jump Navigation Pill Strip */}
      <section className="py-3 border-bottom sticky-top sticky-jump-bar">
        <div className="container">
          <div className="d-flex align-items-center gap-2 overflow-auto py-1 no-scrollbar">
            <span className="small text-secondary fw-semibold text-uppercase me-2 text-nowrap" style={{ fontSize: '0.75rem', letterSpacing: '0.06em' }}>
              Jump To:
            </span>
            {webServicesList.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="badge rounded-pill text-decoration-none px-3 py-2 text-nowrap fw-semibold jump-pill"
              >
                {svc.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 8 Alternating Web Service Sections */}
      <div className="web-services-alternating-container">
        {webServicesList.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={service.id}
              id={service.id}
              className="py-5 py-lg-6 position-relative service-anchor-section"
              style={{
                backgroundColor: isEven ? 'var(--gohy-bg)' : 'var(--gohy-surface)',
              }}
            >
              <div className="container py-3">
                <div className="row align-items-center gy-5">
                  {/* Text Column */}
                  <div className={`col-lg-6 ${isEven ? 'order-lg-1' : 'order-lg-2'}`}>
                    <div className="pe-lg-3">
                      {/* Meta Row (Un-boxed) */}
                      <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                        <span className="font-monospace fw-bold" style={{ color: 'var(--gohy-accent)', fontSize: '0.92rem' }}>
                          {service.num} / 08
                        </span>
                        <span className="small fw-semibold text-uppercase" style={{ color: 'var(--gohy-accent)', fontSize: '0.75rem', letterSpacing: '0.08em' }}>
                          {service.badge}
                        </span>
                        <span className="text-secondary small font-monospace">
                          &bull; {service.tagline}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                        {service.title}
                      </h2>

                      {/* Main Description */}
                      <p className="text-secondary leading-relaxed mb-4" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                        {service.description}
                      </p>

                      {/* 6 Capabilities / Architecture Specifications */}
                      <div className="mb-4">
                        <h4 className="small text-uppercase fw-bold text-white mb-3" style={{ letterSpacing: '0.06em', fontSize: '0.78rem' }}>
                          Architecture &amp; Deliverables:
                        </h4>
                        <div className="row g-2">
                          {service.features.map((feat, fIdx) => (
                            <div key={fIdx} className="col-sm-6">
                              <div className="d-flex align-items-start gap-2 text-secondary small py-1">
                                <i className="bi bi-check2-circle fs-6 mt-1 flex-shrink-0" style={{ color: 'var(--gohy-accent)' }}></i>
                                <span className="text-light">{feat}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA Action */}
                      <div className="pt-3">
                        <button
                          type="button"
                          className="btn btn-gohy-primary rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2 shadow"
                          onClick={handleConsultation}
                        >
                          <span>Build With GoHy Digitals</span>
                          <i className="bi bi-arrow-right card-arrow"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Un-Boxed Layered Showcase Card Column */}
                  <div className={`col-lg-6 ${isEven ? 'order-lg-2' : 'order-lg-1'}`}>
                    <Reveal delay={80}>
                      <div className="gohy-card p-4 p-md-5 rounded-4 position-relative overflow-hidden">
                        <div className="problem-glow-orb" aria-hidden="true"></div>

                        {/* Card Header Bar */}
                        <div className="d-flex justify-content-between align-items-center pb-3 mb-2 border-bottom position-relative z-1" style={{ borderColor: 'var(--gohy-border)' }}>
                          <div className="d-flex align-items-center gap-3">
                            <div className="feature-icon-wrapper" style={{ width: '46px', height: '46px' }}>
                              <i className={`bi ${service.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                            </div>
                            <div>
                              <div className="fw-bold small" style={{ color: 'var(--gohy-text-primary)' }}>{service.title} Overview</div>
                              <div className="text-secondary small" style={{ fontSize: '0.78rem' }}>Modern Web Architecture</div>
                            </div>
                          </div>
                          <span className="small fw-semibold font-monospace" style={{ color: 'var(--gohy-accent)', fontSize: '0.75rem' }}>
                            {service.badge}
                          </span>
                        </div>

                        {/* Clean Borderless Architectural Standards */}
                        <div className="mb-3 position-relative z-1">
                          <div className="execution-pillar-row">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>1. Speed Tuning &amp; Performance</span>
                              <span className="small font-monospace" style={{ color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>Core Vitals</span>
                            </div>
                            <p className="text-secondary small mb-0">Clean frontend markup, asset compression, and mobile-first responsive architecture.</p>
                          </div>

                          <div className="execution-pillar-row">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>2. User Experience &amp; Conversion Focus</span>
                              <span className="small font-monospace" style={{ color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>UX Design</span>
                            </div>
                            <p className="text-secondary small mb-0">Clear calls to action, accessible navigation, and frictionless customer inquiry forms.</p>
                          </div>

                          <div className="execution-pillar-row">
                            <div className="d-flex justify-content-between align-items-center mb-1">
                              <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>3. Maintainable Code &amp; Standards</span>
                              <span className="small font-monospace" style={{ color: 'var(--gohy-accent)', fontSize: '0.72rem' }}>Modern Stack</span>
                            </div>
                            <p className="text-secondary small mb-0">Modular component structure, semantic HTML5, and straightforward handoff documentation.</p>
                          </div>
                        </div>

                        {/* Card Footer Status */}
                        <div className="d-flex align-items-center justify-content-between pt-3 border-top small text-secondary position-relative z-1" style={{ borderColor: 'var(--gohy-border)' }}>
                          <span className="d-flex align-items-center gap-2">
                            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--gohy-accent)', display: 'inline-block' }}></span>
                            Quality-Driven Engineering
                          </span>
                          <span className="text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.06em' }}>GoHy Digitals</span>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. Free Marketing & Tech Audit Closing CTA */}
      <AuditCTASection onOpenConsultation={onOpenConsultation} />
    </div>
  );
}
