import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import PageHeader from '../components/PageHeader';
import AuditCTASection from '../components/home/AuditCTASection';

/**
 * AboutPage Component (Route: /about)
 * 1:1 Complete Architecture based on Jathin Media:
 * 1. Page Header
 * 2. Who We Are & What We Do (Story + 4 capability pillars)
 * 3. What Drives Us Forward (Mission & Vision cards)
 * 4. How We Turn Marketing Into a Growth System (4 framework cards)
 * 5. The Principles Behind Every Decision (6 core principles)
 * 6. Built for Brands That Want Clarity (6 value cards)
 * 7. Closing Free Marketing Audit CTA
 */
export default function AboutPage({ onOpenConsultation }) {
  usePageMeta(
    'About Us — Building Better Digital Experiences and Growth Strategies',
    'GoHy Digitals brings together performance marketing, creative strategy, and web engineering to help businesses in Hyderabad and beyond strengthen their online presence and scale revenue.'
  );

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  const capabilities = [
    {
      icon: 'bi-megaphone',
      title: 'Performance Marketing',
      desc: 'Meta Ads, Google Ads, funnel strategy, creative reels, and comprehensive marketing audits.'
    },
    {
      icon: 'bi-laptop',
      title: 'Web Engineering',
      desc: 'Custom websites, e-commerce storefronts, scalable web apps, and Core Web Vitals optimization.'
    },
    {
      icon: 'bi-palette',
      title: 'Creative Production',
      desc: 'Hook-driven reel scripts, ad flyers, social media collateral, and brand identity design.'
    },
    {
      icon: 'bi-bar-chart-line',
      title: 'Analytics & Tracking',
      desc: 'GA4, pixel setups, conversion event modeling, and transparent weekly performance dashboards.'
    }
  ];

  const systemSteps = [
    {
      num: '01',
      title: 'Deep Account & Funnel Audit',
      badge: 'Discovery',
      desc: 'We examine current ad spend, targeting, conversion pixels, and page speeds to locate leaks and identify immediate quick-win opportunities.'
    },
    {
      num: '02',
      title: 'Growth Architecture & Strategy',
      badge: 'Planning',
      desc: 'We map out custom acquisition funnels, offer positioning, copy angles, and technical website specifications aligned with commercial goals.'
    },
    {
      num: '03',
      title: 'Creative & Code Launch',
      badge: 'Execution',
      desc: 'We produce high-impact ad creatives, scroll-stopping video reels, and deploy fast, responsive landing pages ready for conversion.'
    },
    {
      num: '04',
      title: 'Continuous Optimization & Scale',
      badge: 'Scaling',
      desc: 'Through rapid A/B testing of hooks, copy, and audience segments, we systematically reduce cost-per-lead and scale profitable ad spend.'
    }
  ];

  const principles = [
    {
      icon: 'bi-bullseye',
      title: 'Outcomes Over Vanity Metrics',
      desc: 'We evaluate success by qualified leads, sales pipeline, and ROI — never meaningless impressions or empty clicks.'
    },
    {
      icon: 'bi-shield-check',
      title: '100% Account Ownership',
      desc: 'You maintain full administrative ownership of your ad accounts, domains, hosting, and code. No hostage assets.'
    },
    {
      icon: 'bi-diagram-3',
      title: 'Integrated Creative & Code',
      desc: 'Ads and landing pages cannot work in silos. We build harmonious funnels where messaging and web UX reinforce each other.'
    },
    {
      icon: 'bi-graph-up',
      title: 'Data-Backed Decisions',
      desc: 'Every campaign optimization is powered by analytics and verified conversion data, not subjective opinions or guesswork.'
    },
    {
      icon: 'bi-arrow-repeat',
      title: 'Disciplined Iterative Testing',
      desc: 'We treat marketing as an ongoing experiment: constant testing of ad angles, hooks, and landing page elements.'
    },
    {
      icon: 'bi-heart-pulse',
      title: 'Long-Term Partnership Mindset',
      desc: 'We act as an extension of your internal team, invested in sustainable unit economics and long-term business growth.'
    }
  ];

  const valuePoints = [
    {
      icon: 'bi-unlock',
      title: 'No Long-Term Lock-in',
      desc: 'Flexible monthly agreements after an initial 90-day testing window. We earn your business continuously.'
    },
    {
      icon: 'bi-person-badge',
      title: 'Direct Specialist Access',
      desc: 'Communicate directly with senior strategists, media buyers, and engineers via WhatsApp and scheduled calls.'
    },
    {
      icon: 'bi-speedometer2',
      title: 'Real-Time Dashboards',
      desc: 'Live 24/7 visibility into your ad spend, cost-per-lead, conversion rates, and revenue metrics.'
    },
    {
      icon: 'bi-gear-wide-connected',
      title: 'Tailored Strategies',
      desc: 'No cookie-cutter templates. Every campaign and website is custom-engineered for your specific market.'
    },
    {
      icon: 'bi-lightning-charge',
      title: 'Fast Execution Turnaround',
      desc: 'Rapid campaign setup, agile creative production, and prompt resolution of technical tasks.'
    },
    {
      icon: 'bi-currency-rupee',
      title: 'Transparent Pricing',
      desc: 'Clear, straightforward scopes with zero hidden retainers or surprise fees. Complete financial clarity.'
    }
  ];

  return (
    <div className="about-page">
      {/* 1. Page Header */}
      <PageHeader
        badge="About GoHy Digitals"
        title="Building Better Digital Experiences and Growth Strategies"
        subtitle="We bring together digital marketing, creative strategy, and web development to help businesses strengthen their online presence. Our approach combines thoughtful planning, effective execution, and continuous improvement."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* 2. Who We Are & 4 Capability Pillars */}
      <section className="py-5 position-relative">
        <div className="container py-4">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <span className="badge rounded-pill px-3 py-1 mb-3 border"
                    style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
                <i className="bi bi-compass me-1"></i> Who We Are
              </span>
              <h2 className="display-6 fw-extrabold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                A Modern Agency for Growth-Driven Businesses
              </h2>
              <p className="text-secondary leading-relaxed mb-4" style={{ fontSize: '1.05rem' }}>
                GoHy Digitals is a full-service digital agency based in Hyderabad. We partner with ambitious companies looking to establish an authoritative online footprint, generate qualified sales leads, and build robust web infrastructure.
              </p>
              <p className="text-secondary leading-relaxed mb-4">
                Rather than treating web development and digital marketing as isolated disciplines, we integrate both into unified conversion funnels. The result is websites that not only look modern, but actively attract high-intent traffic and convert visitors into paying clients.
              </p>
              <div className="d-flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  className="btn btn-gohy-primary rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center gap-2 shadow"
                  onClick={handleAuditClick}
                >
                  <span>Book a Free Marketing Audit</span>
                  <i className="bi bi-arrow-right"></i>
                </button>
                <Link to="/digital-marketing-services" className="btn btn-gohy-outline rounded-pill px-4 py-3 fw-semibold">
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-4">
                {capabilities.map((cap, idx) => (
                  <div key={idx} className="col-sm-6">
                    <div className="gohy-card p-4 rounded-4 h-100 border">
                      <div className="feature-icon-wrapper mb-3" style={{ width: '48px', height: '48px' }}>
                        <i className={`bi ${cap.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                      </div>
                      <h3 className="h5 fw-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{cap.title}</h3>
                      <p className="text-secondary small mb-0 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Drives Us Forward: Mission & Vision */}
      <section className="py-5 position-relative border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <span className="badge rounded-pill px-3 py-1 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-eye me-1"></i> Strategic Purpose
            </span>
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              What Drives Us Forward
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              Clear commitments and ambition guiding our client partnerships and digital craftsmanship.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="gohy-card p-4 p-md-5 rounded-4 h-100 border position-relative overflow-hidden">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                    <i className="bi bi-flag fs-4" style={{ color: 'var(--gohy-accent)' }}></i>
                  </div>
                  <h3 className="h4 fw-bold mb-0 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                    Our Mission
                  </h3>
                </div>
                <p className="text-secondary leading-relaxed mb-0" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                  To help forward-thinking businesses build resilient, scalable digital systems by uniting high-performance media buying with precision web engineering — eliminating wasted ad spend and delivering transparent, measurable growth.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="gohy-card p-4 p-md-5 rounded-4 h-100 border position-relative overflow-hidden">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="feature-icon-wrapper" style={{ width: '48px', height: '48px' }}>
                    <i className="bi bi-binoculars fs-4" style={{ color: 'var(--gohy-accent)' }}></i>
                  </div>
                  <h3 className="h4 fw-bold mb-0 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                    Our Vision
                  </h3>
                </div>
                <p className="text-secondary leading-relaxed mb-0" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                  To become the most trusted digital marketing and web engineering partner for growing companies across India, recognized for technical rigor, relentless optimization, and measurable commercial results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Turn Marketing Into a Growth System */}
      <section className="py-5 position-relative border-top" style={{ borderColor: 'var(--gohy-border)' }}>
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <span className="badge rounded-pill px-3 py-1 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-gear me-1"></i> Methodology
            </span>
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              How We Turn Marketing Into a Growth System
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              A disciplined, reproducible approach that eliminates guesswork and builds sustainable pipelines.
            </p>
          </div>

          <div className="row g-4">
            {systemSteps.map((step) => (
              <div key={step.num} className="col-lg-3 col-sm-6">
                <div className="gohy-card p-4 rounded-4 h-100 border d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="fw-extrabold display-6 font-monospace" style={{ color: 'var(--gohy-accent)' }}>
                        {step.num}
                      </span>
                      <span className="badge rounded-pill px-3 py-1 small" style={{ backgroundColor: 'var(--gohy-surface)', color: 'var(--gohy-text-secondary)', border: '1px solid var(--gohy-border)' }}>
                        {step.badge}
                      </span>
                    </div>
                    <h3 className="h5 fw-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                      {step.title}
                    </h3>
                    <p className="text-secondary small leading-relaxed mb-0">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Principles Behind Every Decision */}
      <section className="py-5 position-relative border-top" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <span className="badge rounded-pill px-3 py-1 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-check-all me-1"></i> Core Values
            </span>
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              The Principles Behind Every Decision
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              Foundational standards guiding how we manage client campaigns, write code, and communicate.
            </p>
          </div>

          <div className="row g-4">
            {principles.map((item, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="gohy-card p-4 rounded-4 h-100 border d-flex flex-column justify-content-between">
                  <div>
                    <div className="feature-icon-wrapper mb-3" style={{ width: '48px', height: '48px' }}>
                      <i className={`bi ${item.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <h3 className="h5 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                      {item.title}
                    </h3>
                    <p className="text-secondary small leading-relaxed mb-0">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Built for Brands That Want Clarity, Not Promises */}
      <section className="py-5 position-relative border-top" style={{ borderColor: 'var(--gohy-border)' }}>
        <div className="container py-4">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
            <span className="badge rounded-pill px-3 py-1 mb-3 border"
                  style={{ backgroundColor: 'var(--gohy-card)', color: 'var(--gohy-accent)', borderColor: 'var(--gohy-border)' }}>
              <i className="bi bi-gem me-1"></i> Agency Standard
            </span>
            <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              Built for Brands That Want Clarity, Not Promises
            </h2>
            <p className="text-secondary leading-relaxed mb-0">
              What you can reliably count on every day of our partnership.
            </p>
          </div>

          <div className="row g-4">
            {valuePoints.map((val, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="gohy-card p-4 rounded-4 h-100 border d-flex flex-column justify-content-between">
                  <div>
                    <div className="feature-icon-wrapper mb-3" style={{ width: '48px', height: '48px' }}>
                      <i className={`bi ${val.icon} fs-4`} style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                    <h3 className="h5 fw-bold mb-2 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                      {val.title}
                    </h3>
                    <p className="text-secondary small leading-relaxed mb-0">
                      {val.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Free Marketing Audit Closing CTA */}
      <AuditCTASection onOpenConsultation={onOpenConsultation} />
    </div>
  );
}
