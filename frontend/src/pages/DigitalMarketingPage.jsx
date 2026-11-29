import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';

/**
 * DigitalMarketingPage Component (Route: /digital-marketing)
 */
export default function DigitalMarketingPage({ onOpenConsultation }) {
  usePageMeta(
    'Digital Marketing Services — SEO, PPC & Social Media',
    'Discover GoHy Digitals marketing services including SEO, Google Ads PPC, Meta advertising, and analytics reporting.'
  );
  const marketingServices = [
    {
      title: 'SEO & SEM Solutions',
      icon: 'bi-search',
      path: '/services/seo-sem',
      badge: 'Core Service',
      description: 'Search engine optimization and paid search marketing designed to capture commercial intent queries and increase organic search authority.',
      benefits: ['Higher search rankings on Google', 'Commercial intent keyword targeting', 'Local search visibility for regional markets']
    },
    {
      title: 'Social Media Marketing',
      icon: 'bi-instagram',
      path: '/services/social-media-marketing',
      badge: 'High Engagement',
      description: 'Targeted brand awareness and direct lead generation across Meta (Instagram & Facebook), LinkedIn B2B, and visual social platforms.',
      benefits: ['Custom high-converting ad creatives', 'Precise demographic & interest targeting', 'Continuous split testing & ad scaling']
    },
    {
      title: 'PPC Advertising (Google Ads)',
      icon: 'bi-graph-up-arrow',
      path: '/services/ppc-advertising',
      badge: 'Immediate ROI',
      description: 'Laser-focused paid search and display campaigns engineered to deliver high-quality inquiries with minimal cost per acquisition.',
      benefits: ['Active intent buyer capture', 'Negative keyword spend protection', 'End-to-end conversion tracking & ROAS dashboards']
    },
    {
      title: 'Content Marketing & Strategy',
      icon: 'bi-file-text',
      path: '/services/seo-sem',
      badge: 'Authority Building',
      description: 'Informative, search-optimized articles, blog posts, case studies, and ad copies that position your company as an industry authority.',
      benefits: ['Educational buyer-journey content', 'Keyword-rich landing page copy', 'Long-term organic traffic compounds']
    },
    {
      title: 'Lead Generation Campaigns',
      icon: 'bi-funnel',
      path: '/services/ppc-advertising',
      badge: 'Sales Acceleration',
      description: 'Multi-stage digital funnels combining instant lead forms, optimized landing pages, and instant WhatsApp inquiry handoffs.',
      benefits: ['Pre-qualified business leads', 'Automated email/SMS notification flows', 'High click-to-lead conversion rates']
    },
    {
      title: 'Analytics, Tagging & Reporting',
      icon: 'bi-bar-chart-line',
      path: '/services/seo-sem',
      badge: 'Data Driven',
      description: 'Google Analytics 4 (GA4), Google Tag Manager, and conversion event tracking setup providing full attribution clarity.',
      benefits: ['Granular attribution modeling', 'Call, form, and WhatsApp conversion tracking', 'Transparent weekly & monthly executive dashboards']
    }
  ];

  return (
    <div className="digital-marketing-page">
      <PageHeader
        badge="End-to-End Solutions"
        title="Digital Marketing Services Engineered for Measurable Growth"
        subtitle="We help forward-thinking brands accelerate visibility, capture high-intent leads, and maximize advertising return through integrated SEO, PPC, and social media campaigns."
        breadcrumbs={[{ label: 'Digital Marketing' }]}
      />

      {/* Services Grid */}
      <section className="marketing-services-grid py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-bullseye me-1"></i> Capabilities
            </span>
            <h2 className="display-6 fw-bold mb-3">Our Digital Marketing Services</h2>
            <p className="text-secondary max-w-650 mx-auto">
              Every marketing service is customized around your target market, sales cycle, and commercial goals.
            </p>
          </div>

          <div className="row g-4">
            {marketingServices.map((service, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="gohy-card h-100 p-4 rounded-4 d-flex flex-column justify-content-between position-relative">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="feature-icon-wrapper">
                        <i className={`bi ${service.icon} text-accent fs-3`}></i>
                      </div>
                      <span className="badge gohy-badge-subtle px-2 py-1 small">{service.badge}</span>
                    </div>
                    <h3 className="h5 fw-bold mb-3">{service.title}</h3>
                    <p className="text-secondary small mb-4">{service.description}</p>
                    <ul className="list-unstyled mb-4">
                      {service.benefits.map((b, bIdx) => (
                        <li key={bIdx} className="small text-secondary mb-2 d-flex align-items-center gap-2">
                          <i className="bi bi-check2 text-accent"></i>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <Link to={service.path} className="btn btn-outline-success btn-sm w-100 rounded-pill fw-semibold">
                      Learn More & View Process <i className="bi bi-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose GoHy Marketing */}
      <section className="marketing-focus-section py-5 my-4">
        <div className="container">
          <div className="gohy-card p-4 p-md-5 rounded-4">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                  <i className="bi bi-trophy me-1"></i> Why Our Marketing Works
                </span>
                <h3 className="display-6 fw-bold mb-3">We Focus on Lead Quality, Not Vanity Metrics</h3>
                <p className="text-secondary mb-3">
                  Too many agencies report millions of impressions that fail to generate revenue. At GoHy Digitals, every campaign is tuned toward commercial intent, lead quality, and phone/WhatsApp conversations.
                </p>
                <div className="d-flex flex-column gap-2 mb-4">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-accent"></i>
                    <span className="fw-semibold">No long-term lock-in contracts</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-accent"></i>
                    <span className="fw-semibold">100% transparent ad spend in your own accounts</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill text-accent"></i>
                    <span className="fw-semibold">Dedicated account manager based in Hyderabad</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-gohy-primary px-4 py-2 rounded-pill fw-semibold"
                  onClick={onOpenConsultation}
                >
                  Schedule Strategy Session
                </button>
              </div>
              <div className="col-lg-6">
                <div className="p-4 rounded-3 border border-secondary border-opacity-25 bg-dark">
                  <h4 className="h6 text-accent text-uppercase fw-bold mb-3">Client Performance Testimonial</h4>
                  <blockquote className="fst-italic text-light small mb-3">
                    "As a Dubai-based dental clinic, we needed a Google Ads partner who understands local competition and patient intent. GOHY Digital delivered effective PPC campaigns that improved our enquiry quality and conversions. Very satisfied with the performance."
                  </blockquote>
                  <div className="d-flex align-items-center gap-2">
                    <div className="avatar-circle">MC</div>
                    <div>
                      <div className="fw-bold small">Magnum Clinic</div>
                      <div className="text-muted small">Healthcare Partner, Dubai</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title="Ready to Scale Your Customer Acquisition?"
        subtitle="Get a complimentary digital marketing audit and customized strategy roadmap for your business."
      />
    </div>
  );
}
