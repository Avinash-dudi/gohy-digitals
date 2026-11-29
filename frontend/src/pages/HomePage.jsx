import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Statistics from '../components/Statistics';
import TechStack from '../components/TechStack';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';

/**
 * HomePage Component (Route: /)
 * Introduces the company and directs visitors to dedicated subpages
 */
export default function HomePage({ onOpenConsultation }) {
  usePageMeta(
    'Complete Web Services & End-to-End Digital Marketing',
    'GoHy Digitals provides high-performance web development and ROI-focused digital marketing solutions in Hyderabad, India.'
  );

  return (
    <div className="home-page">
      {/* Hero Section with Live Code Visual */}
      <Hero onOpenConsultation={onOpenConsultation} />

      {/* Verified Statistics Bar */}
      <Statistics />

      {/* Why Choose GoHy Digitals */}
      <WhyChooseUs />

      {/* Services Overview Preview */}
      <section className="services-overview-preview py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
              <i className="bi bi-gear-wide-connected me-1"></i> Core Capabilities
            </span>
            <h2 className="display-6 fw-bold mb-3">Comprehensive Digital Solutions</h2>
            <p className="text-secondary max-w-650 mx-auto">
              Explore our core digital marketing and web engineering service offerings designed to elevate your brand.
            </p>
          </div>
          <Services onOpenConsultation={onOpenConsultation} />
          <div className="text-center mt-4">
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/web-services" className="btn btn-gohy-primary px-4 py-2 rounded-pill fw-semibold">
                Explore Web Services <i className="bi bi-arrow-right ms-1"></i>
              </Link>
              <Link to="/digital-marketing" className="btn btn-gohy-outline px-4 py-2 rounded-pill fw-semibold">
                Explore Digital Marketing <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Portfolio Highlights */}
      <section className="portfolio-preview-section py-5">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="badge gohy-badge px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-briefcase me-1"></i> Proven Track Record
              </span>
              <h2 className="display-6 fw-bold mb-2">Selected Client Work</h2>
              <p className="text-secondary mb-0">Real websites and digital campaigns delivered for real businesses.</p>
            </div>
            <Link to="/portfolio" className="btn btn-gohy-outline rounded-pill px-4 py-2 mt-3 mt-md-0">
              View All Projects <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
          <Portfolio />
        </div>
      </section>

      {/* Technologies Preview */}
      <section className="tech-preview-section py-5">
        <div className="container">
          <TechStack />
          <div className="text-center mt-3">
            <Link to="/technologies" className="btn btn-gohy-outline rounded-pill px-4 py-2">
              Browse Full Technology Stack <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Verified Client Testimonials */}
      <Testimonials />

      {/* Bottom Consultation CTA */}
      <CTASection onOpenConsultation={onOpenConsultation} />
    </div>
  );
}
