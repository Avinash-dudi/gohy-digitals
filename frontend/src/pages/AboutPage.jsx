import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import Statistics from '../components/Statistics';
import WhyChooseUs from '../components/WhyChooseUs';
import CTASection from '../components/CTASection';

/**
 * AboutPage Component (Route: /about)
 */
export default function AboutPage({ onOpenConsultation }) {
  usePageMeta(
    'About Us — Mission, Vision & Strategic Approach',
    'Learn about GoHy Digitals, our mission, vision, structured 4-step approach, and why businesses trust us for digital growth.'
  );

  return (
    <div className="about-page">
      <PageHeader
        badge="About GoHy Digitals"
        title="We Empower Modern Businesses Through Digital Innovation"
        subtitle="GoHy Digitals is a full-service web development and digital marketing agency based in Hyderabad, India. We architect high-converting websites and data-driven marketing campaigns that turn digital presence into measurable business revenue."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Verified Statistics Bar */}
      <Statistics />

      {/* Mission & Vision Section */}
      <section className="mission-vision-section py-5 my-4">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="gohy-card h-100 p-4 p-md-5 rounded-4 position-relative overflow-hidden">
                <div className="feature-icon-wrapper mb-3">
                  <i className="bi bi-compass text-accent fs-3"></i>
                </div>
                <h3 className="h4 fw-bold mb-3">Our Mission</h3>
                <p className="text-secondary leading-relaxed mb-0">
                  To empower ambitious businesses with world-class digital tools, modern web platforms, and precision marketing strategies. We believe in transparency, technical integrity, and delivering solutions that yield quantifiable commercial outcomes rather than vanity metrics.
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="gohy-card h-100 p-4 p-md-5 rounded-4 position-relative overflow-hidden">
                <div className="feature-icon-wrapper mb-3">
                  <i className="bi bi-eye text-accent fs-3"></i>
                </div>
                <h3 className="h4 fw-bold mb-3">Our Vision</h3>
                <p className="text-secondary leading-relaxed mb-0">
                  To become the premier trusted digital partner for organizations expanding online across India and global markets. We envision a digital landscape where every business—regardless of sector—can access enterprise-level web engineering and ROI-focused marketing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our 4-Stage Approach */}
      <section className="our-approach-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-diagram-3 me-1"></i> Structured Execution
            </span>
            <h2 className="display-6 fw-bold mb-3">Our Strategic Approach</h2>
            <p className="text-secondary max-w-650 mx-auto">
              How we turn business objectives into reliable, high-performing digital platforms.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="gohy-card p-4 rounded-4 text-center h-100">
                <div className="step-circle mb-3 mx-auto">01</div>
                <h4 className="h5 fw-bold mb-2">Discovery & Audit</h4>
                <p className="text-secondary small mb-0">
                  We analyze your market positioning, competitive landscape, target audience, and current digital bottlenecks.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="gohy-card p-4 rounded-4 text-center h-100">
                <div className="step-circle mb-3 mx-auto">02</div>
                <h4 className="h5 fw-bold mb-2">Strategy & Architecture</h4>
                <p className="text-secondary small mb-0">
                  We formulate custom solutions, UI/UX wireframes, technical architectures, and marketing roadmaps aligned to your KPIs.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="gohy-card p-4 rounded-4 text-center h-100">
                <div className="step-circle mb-3 mx-auto">03</div>
                <h4 className="h5 fw-bold mb-2">Precision Execution</h4>
                <p className="text-secondary small mb-0">
                  Our engineers build responsive, fast code, and our marketing specialists deploy laser-targeted PPC, SEO, and social campaigns.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="gohy-card p-4 rounded-4 text-center h-100">
                <div className="step-circle mb-3 mx-auto">04</div>
                <h4 className="h5 fw-bold mb-2">Testing & Continuous Growth</h4>
                <p className="text-secondary small mb-0">
                  Rigorous quality testing across devices, ongoing analytics reviews, and proactive performance optimizations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us */}
      <WhyChooseUs />

      {/* Verified Strengths Grid */}
      <section className="company-strengths-section py-5 my-4">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-award me-1"></i> Core Strengths
            </span>
            <h2 className="display-6 fw-bold mb-3">Why Industry Leaders Trust GoHy</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="d-flex gap-3">
                <i className="bi bi-check-circle-fill text-accent fs-4 flex-shrink-0"></i>
                <div>
                  <h5 className="fw-bold mb-1">Lead Quality First</h5>
                  <p className="text-secondary small">
                    We focus on genuine, high-intent inquiries over superficial page views or traffic metrics.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="d-flex gap-3">
                <i className="bi bi-check-circle-fill text-accent fs-4 flex-shrink-0"></i>
                <div>
                  <h5 className="fw-bold mb-1">Full-Stack Capability</h5>
                  <p className="text-secondary small">
                    End-to-end expertise spanning user interface design, modern frontend coding, and digital marketing.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="d-flex gap-3">
                <i className="bi bi-check-circle-fill text-accent fs-4 flex-shrink-0"></i>
                <div>
                  <h5 className="fw-bold mb-1">Transparent Communication</h5>
                  <p className="text-secondary small">
                    Clear reporting, direct communication via phone and WhatsApp, and honest technical guidance.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="d-flex gap-3">
                <i className="bi bi-check-circle-fill text-accent fs-4 flex-shrink-0"></i>
                <div>
                  <h5 className="fw-bold mb-1">Verified Performance</h5>
                  <p className="text-secondary small">
                    Over 450+ websites delivered and 200+ campaigns executed with a 98% satisfaction rate.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="d-flex gap-3">
                <i className="bi bi-check-circle-fill text-accent fs-4 flex-shrink-0"></i>
                <div>
                  <h5 className="fw-bold mb-1">Local & Global Reach</h5>
                  <p className="text-secondary small">
                    Headquartered in Hyderabad with client engagements expanding across India and internationally.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="d-flex gap-3">
                <i className="bi bi-check-circle-fill text-accent fs-4 flex-shrink-0"></i>
                <div>
                  <h5 className="fw-bold mb-1">Ongoing Support</h5>
                  <p className="text-secondary small">
                    Long-term maintenance, security patching, and website optimization long after launch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection onOpenConsultation={onOpenConsultation} />
    </div>
  );
}
