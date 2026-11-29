import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import CTASection from '../components/CTASection';

/**
 * WebServicesPage Component (Route: /web-services)
 */
export default function WebServicesPage({ onOpenConsultation }) {
  usePageMeta(
    'Web Services — Custom Websites, E-Commerce & UI/UX Design',
    'Explore GoHy Digitals web engineering services: responsive websites, custom web apps, e-commerce stores, and UI/UX design.'
  );
  const webServices = [
    {
      title: 'Website Development',
      icon: 'bi-code-slash',
      path: '/services/website-development',
      badge: 'High Performance',
      description: 'Custom, responsive websites built with modern frontend frameworks for lightning-fast speeds and high search engine discoverability.',
      features: ['React & Next.js architectures', '100% responsive across all screens', 'Sub-second loading times & Core Web Vitals optimized']
    },
    {
      title: 'E-commerce Solutions',
      icon: 'bi-cart3',
      path: '/services/ecommerce',
      badge: 'Secure & Scalable',
      description: 'Feature-rich online store platforms engineered for seamless catalog browsing, rapid checkout, and high conversion velocity.',
      features: ['Razorpay, Cashfree & UPI integrations', 'Automated inventory & order tracking', 'Mobile-first shopping & cart abandonment recovery']
    },
    {
      title: 'UI/UX Interface Design',
      icon: 'bi-palette',
      path: '/services/ui-ux-design',
      badge: 'Modern Aesthetic',
      description: 'Intuitive, aesthetically sophisticated, and user-centered digital interfaces crafted to elevate brand authority.',
      features: ['Figma design systems & wireframing', 'Interactive high-fidelity prototypes', 'Accessible (WCAG) conversion-focused layouts']
    },
    {
      title: 'Website Maintenance & Support',
      icon: 'bi-shield-check',
      path: '/services/maintenance',
      badge: 'Technical Care',
      description: 'Proactive security updates, scheduled off-site backups, and ongoing technical support to keep platforms running smoothly.',
      features: ['Automated uptime & SSL health monitoring', 'Scheduled security & patch updates', 'Speed tuning & monthly maintenance logs']
    },
    {
      title: 'Custom Web Solutions & Portals',
      icon: 'bi-layers',
      path: '/services/website-development',
      badge: 'Enterprise Grade',
      description: 'Tailored institutional portals, booking systems, and business platforms built to match your operational workflows.',
      features: ['Role-based dashboards & data views', 'Modular component architecture', 'RESTful API integrations & third-party connectors']
    },
    {
      title: 'Website Redesign & Modernization',
      icon: 'bi-arrow-repeat',
      path: '/services/website-development',
      badge: 'Transformative',
      description: 'Transform outdated, slow legacy websites into modern, mobile-optimized platforms that reflect your evolving brand.',
      features: ['Modern visual design overhaul', 'Improved mobile usability & navigation', 'Retained SEO equity & redirect mapping']
    }
  ];

  return (
    <div className="web-services-page">
      <PageHeader
        badge="Engineering Excellence"
        title="Modern Web Development & Engineering Services"
        subtitle="We build high-performance, responsive websites, institutional platforms, and e-commerce solutions that combine striking design with clean, scalable code."
        breadcrumbs={[{ label: 'Web Services' }]}
      />

      {/* Services Grid */}
      <section className="web-services-grid py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-cpu me-1"></i> Development Capabilities
            </span>
            <h2 className="display-6 fw-bold mb-3">Our Web Engineering Services</h2>
            <p className="text-secondary max-w-650 mx-auto">
              Every website we build is crafted mobile-first, optimized for search engines, and built with modern technologies.
            </p>
          </div>

          <div className="row g-4">
            {webServices.map((service, index) => (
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
                      {service.features.map((f, fIdx) => (
                        <li key={fIdx} className="small text-secondary mb-2 d-flex align-items-center gap-2">
                          <i className="bi bi-check2 text-accent"></i>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <Link to={service.path} className="btn btn-outline-success btn-sm w-100 rounded-pill fw-semibold">
                      Explore Service Details <i className="bi bi-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Standards Section */}
      <section className="technical-standards-section py-5 my-4">
        <div className="container">
          <div className="gohy-card p-4 p-md-5 rounded-4">
            <div className="text-center mb-5">
              <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-shield-lock me-1"></i> Technical Standards
              </span>
              <h3 className="display-6 fw-bold mb-3">Engineered for Reliability & Scale</h3>
              <p className="text-secondary max-w-650 mx-auto">
                We adhere to strict engineering baselines designed to support security, maintainability, and responsive load speed.
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-3 col-6 text-center">
                <div className="display-6 fw-bold text-accent mb-1">&lt; 1.2s</div>
                <div className="fw-semibold small">First Contentful Paint</div>
                <div className="text-muted small">Optimized Core Web Vitals</div>
              </div>
              <div className="col-md-3 col-6 text-center">
                <div className="display-6 fw-bold text-accent mb-1">100%</div>
                <div className="fw-semibold small">Mobile Responsive</div>
                <div className="text-muted small">Cross-device tested</div>
              </div>
              <div className="col-md-3 col-6 text-center">
                <div className="display-6 fw-bold text-accent mb-1">SSL / TLS</div>
                <div className="fw-semibold small">Encrypted Security</div>
                <div className="text-muted small">Hardened protocols</div>
              </div>
              <div className="col-md-3 col-6 text-center">
                <div className="display-6 fw-bold text-accent mb-1">98%</div>
                <div className="fw-semibold small">Client Satisfaction</div>
                <div className="text-muted small">Across 450+ delivered platforms</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        onOpenConsultation={onOpenConsultation}
        title="Ready to Build Your New Website?"
        subtitle="Speak directly with our technical team to discuss project specifications, timelines, and pricing."
      />
    </div>
  );
}
