import React from 'react';
import Reveal from './Reveal';
import SectionEyebrow from './SectionEyebrow';

/**
 * 4-Step Growth Framework & Approach
 */
export default function WhyChooseUs() {
  const steps = [
    {
      num: '01',
      title: 'Audit & Analysis',
      badge: 'Discovery',
      description: 'We audit your active ad accounts, website funnel, and competitors to locate wasted spend and uncover immediate growth opportunities.',
      icon: 'bi-search'
    },
    {
      num: '02',
      title: 'Strategy & Architecture',
      badge: 'Planning',
      description: 'We design laser-targeted paid acquisition funnels, offer positioning, and modern web architectures tailored to your commercial goals.',
      icon: 'bi-diagram-3'
    },
    {
      num: '03',
      title: 'Creative & Code Launch',
      badge: 'Execution',
      description: 'We produce scroll-stopping ad creatives, hook-driven reels, and deploy fast, conversion-optimized responsive websites.',
      icon: 'bi-rocket-takeoff'
    },
    {
      num: '04',
      title: 'Optimization & Scale',
      badge: 'Continuous ROI',
      description: 'Through constant A/B testing, bid refinement, and transparent attribution reporting, we drive down CPL and scale revenue.',
      icon: 'bi-arrow-repeat'
    }
  ];

  return (
    <section id="approach" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-bg)' }}>
      <div className="container py-4">
        {/* Section Header */}
        <Reveal>
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <SectionEyebrow label="How We Work" centered />

            <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              Our 4-Step Growth Framework
            </h2>

            <p className="text-secondary leading-relaxed">
              A structured, disciplined approach that turns digital opportunities into sustainable, measurable revenue.
            </p>
          </div>
        </Reveal>

        {/* 4-Column Process Grid */}
        <div className="row g-4">
          {steps.map((step, idx) => (
            <div className="col-lg-3 col-sm-6" key={step.num}>
              <Reveal delay={idx * 65} className="h-100">
                <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between position-relative">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <span className="fw-extrabold display-6 font-monospace" style={{ color: 'var(--gohy-accent)', opacity: 0.9 }}>
                        {step.num}
                      </span>
                      <span className="small text-uppercase fw-semibold text-secondary" style={{ fontSize: '0.7rem', letterSpacing: '0.08em' }}>
                        {step.badge}
                      </span>
                    </div>

                    <h3 className="h5 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                      {step.title}
                    </h3>

                    <p className="text-secondary small leading-relaxed mb-0">
                      {step.description}
                    </p>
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
