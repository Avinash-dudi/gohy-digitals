import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Modern Agency Hero Component — Jathin Media Reference Architecture
 * Features the approved agency headline, standardized "Book a Free Marketing Audit" CTA,
 * compact 4-item capabilities trust row, and an authentic campaign performance dashboard
 * with an SVG line chart, floating metric badges, and clear illustrative UI labels.
 */
export default function Hero({ onOpenConsultation }) {
  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="home" className="hero-section position-relative overflow-hidden py-5 py-lg-6 grid-bg">
      {/* Background radial glow */}
      <div className="hero-glow" aria-hidden="true"></div>

      <div className="container position-relative py-4 py-lg-5">
        <div className="row align-items-center gy-5">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="col-lg-7 text-center text-lg-start">
            {/* Pill Badge */}
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4 border"
                 style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
              <span className="hero-status-dot" style={{ backgroundColor: 'var(--gohy-accent)', width: '8px', height: '8px', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 10px var(--gohy-accent)' }}></span>
              <span className="small fw-semibold text-uppercase tracking-wider" style={{ letterSpacing: '0.08em', fontSize: '0.78rem' }}>
                Strategy &bull; Growth &bull; Impact
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="display-4 fw-extrabold mb-4" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.15', letterSpacing: '-0.03em' }}>
              Marketing Strategies Built to Drive{' '}
              <span style={{ color: 'var(--gohy-accent)', position: 'relative', display: 'inline-block' }}>
                Better Leads,
              </span>{' '}
              Campaigns, and Business Growth.
            </h1>

            {/* Approved Hero Description */}
            <p className="lead text-secondary mb-5" style={{ fontSize: '1.12rem', lineHeight: '1.7', maxWidth: '640px' }}>
              We help businesses grow through performance marketing, creative campaigns, conversion-focused websites, and data-driven digital strategies. From paid advertising and social media to landing pages and analytics, we focus on attracting the right audience and turning opportunities into measurable growth.
            </p>

            {/* Call to Action Buttons */}
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start mb-4">
              <button
                type="button"
                className="btn btn-gohy-primary btn-lg px-4 py-3 rounded-pill fw-bold d-inline-flex align-items-center gap-2 shadow"
                onClick={handleAuditClick}
              >
                <span>Book a Free Marketing Audit</span>
                <i className="bi bi-arrow-right-short fs-4"></i>
              </button>
              <a
                href="#services"
                className="btn btn-gohy-outline btn-lg px-4 py-3 rounded-pill fw-semibold d-inline-flex align-items-center gap-2"
              >
                <span>Explore Our Services</span>
                <i className="bi bi-chevron-down small"></i>
              </a>
            </div>

            {/* Compact Capabilities / Trust Row (Targeted 4 Items) */}
            <div className="d-flex flex-wrap gap-3 gap-md-4 justify-content-center justify-content-lg-start pt-3 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
              <div className="d-flex align-items-center gap-2 small text-secondary">
                <i className="bi bi-check2-circle fs-5" style={{ color: 'var(--gohy-accent)' }}></i>
                <span className="fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Meta Ads</span>
              </div>
              <div className="d-flex align-items-center gap-2 small text-secondary">
                <i className="bi bi-check2-circle fs-5" style={{ color: 'var(--gohy-accent)' }}></i>
                <span className="fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Google Ads</span>
              </div>
              <div className="d-flex align-items-center gap-2 small text-secondary">
                <i className="bi bi-check2-circle fs-5" style={{ color: 'var(--gohy-accent)' }}></i>
                <span className="fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Creative Strategy</span>
              </div>
              <div className="d-flex align-items-center gap-2 small text-secondary">
                <i className="bi bi-check2-circle fs-5" style={{ color: 'var(--gohy-accent)' }}></i>
                <span className="fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>Growth Audits</span>
              </div>
            </div>
          </div>

          {/* Right Column: Campaign Performance Dashboard Visual */}
          <div className="col-lg-5">
            <div className="position-relative mx-auto" style={{ maxWidth: '490px' }}>
              {/* Top-Right Floating Metric Badge */}
              <div
                className="position-absolute d-none d-sm-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg border"
                style={{
                  top: '-26px',
                  right: '-16px',
                  zIndex: 3,
                  backgroundColor: 'var(--gohy-card)',
                  borderColor: 'var(--gohy-accent)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '28px', height: '28px', backgroundColor: 'rgba(14, 173, 105, 0.2)', color: 'var(--gohy-accent)' }}
                >
                  <i className="bi bi-arrow-up-right fw-bold"></i>
                </div>
                <div className="text-start">
                  <div className="fw-bold small" style={{ color: 'var(--gohy-text-primary)', fontSize: '0.82rem', lineHeight: 1.1 }}>
                    +148% Lead Velocity
                  </div>
                  <div className="text-secondary font-monospace" style={{ fontSize: '0.68rem' }}>
                    Illustrative Model
                  </div>
                </div>
              </div>

              {/* Main Agency Dashboard Card */}
              <div
                className="agency-preview-card p-4 rounded-4 shadow-lg position-relative border"
                style={{
                  backgroundColor: 'var(--gohy-card)',
                  borderColor: 'var(--gohy-border)',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)'
                }}
              >
                {/* Header Bar */}
                <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom" style={{ borderColor: 'var(--gohy-border)' }}>
                  <div className="d-flex align-items-center gap-2">
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }}></span>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#eab308' }}></span>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#0EAD69' }}></span>
                    <span className="small fw-semibold ms-2 text-secondary font-monospace" style={{ fontSize: '0.78rem' }}>
                      campaign-monitor.live
                    </span>
                  </div>
                  <span className="badge rounded-pill px-2 py-1 font-monospace" style={{ backgroundColor: 'rgba(14, 173, 105, 0.12)', color: 'var(--gohy-accent)', fontSize: '0.7rem' }}>
                    &bull; Active Funnel
                  </span>
                </div>

                {/* Performance Summary Metrics */}
                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <div className="p-2 rounded-3 text-center border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                      <span className="text-secondary d-block" style={{ fontSize: '0.7rem' }}>Weekly Reach</span>
                      <span className="fw-bold small font-monospace" style={{ color: 'var(--gohy-text-primary)' }}>124.8K</span>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 rounded-3 text-center border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                      <span className="text-secondary d-block" style={{ fontSize: '0.7rem' }}>Avg. Cost/Lead</span>
                      <span className="fw-bold small font-monospace" style={{ color: 'var(--gohy-accent)' }}>-34% CPL</span>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="p-2 rounded-3 text-center border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                      <span className="text-secondary d-block" style={{ fontSize: '0.7rem' }}>Conv. Rate</span>
                      <span className="fw-bold small font-monospace" style={{ color: 'var(--gohy-text-primary)' }}>4.8%</span>
                    </div>
                  </div>
                </div>

                {/* SVG Performance Line Chart Visual */}
                <div className="p-3 rounded-3 mb-3 border position-relative" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)', fontSize: '0.8rem' }}>
                      Campaign Growth Curve <span className="text-secondary fw-normal font-monospace" style={{ fontSize: '0.7rem' }}>(Illustrative Model)</span>
                    </span>
                    <span className="badge small font-monospace text-secondary" style={{ backgroundColor: 'var(--gohy-card)', fontSize: '0.68rem', border: '1px solid var(--gohy-border)' }}>
                      Meta + Google Ads
                    </span>
                  </div>

                  <svg viewBox="0 0 380 130" className="w-100" style={{ height: '110px' }} preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gohyPerformanceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0EAD69" stopOpacity="0.4" />
                        <stop offset="60%" stopColor="#0EAD69" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#0EAD69" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Grid Lines */}
                    <line x1="0" y1="25" x2="380" y2="25" stroke="var(--gohy-border)" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="0" y1="65" x2="380" y2="65" stroke="var(--gohy-border)" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="0" y1="105" x2="380" y2="105" stroke="var(--gohy-border)" strokeDasharray="3 3" opacity="0.6" />

                    {/* Shaded Area */}
                    <path
                      d="M 10 115 Q 90 100, 160 70 T 270 40 T 370 18 L 370 125 L 10 125 Z"
                      fill="url(#gohyPerformanceGradient)"
                    />

                    {/* Glowing Trend Line */}
                    <path
                      d="M 10 115 Q 90 100, 160 70 T 270 40 T 370 18"
                      fill="none"
                      stroke="#0EAD69"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Key Checkpoint Data Nodes */}
                    <circle cx="10" cy="115" r="4" fill="var(--gohy-card)" stroke="#0EAD69" strokeWidth="2" />
                    <circle cx="160" cy="70" r="4" fill="var(--gohy-card)" stroke="#0EAD69" strokeWidth="2" />
                    <circle cx="270" cy="40" r="4" fill="var(--gohy-card)" stroke="#0EAD69" strokeWidth="2" />
                    <circle cx="370" cy="18" r="5" fill="#0EAD69" stroke="var(--gohy-card)" strokeWidth="2" />
                  </svg>

                  {/* Timeline Axis */}
                  <div className="d-flex justify-content-between text-secondary font-monospace pt-1" style={{ fontSize: '0.68rem' }}>
                    <span>Launch</span>
                    <span>Testing</span>
                    <span>Optimization</span>
                    <span style={{ color: 'var(--gohy-accent)', fontWeight: 600 }}>Scale</span>
                  </div>
                </div>

                {/* Channel Split & Conversion Rate Bar */}
                <div className="p-3 rounded-3 mb-2 border" style={{ backgroundColor: 'var(--gohy-surface)', borderColor: 'var(--gohy-border)' }}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="small text-secondary" style={{ fontSize: '0.78rem' }}>Channel Distribution</span>
                    <span className="small font-monospace" style={{ color: 'var(--gohy-text-primary)', fontSize: '0.75rem' }}>Meta 55% &bull; Google 45%</span>
                  </div>
                  <div className="progress" style={{ height: '6px', backgroundColor: 'var(--gohy-card)' }}>
                    <div className="progress-bar" style={{ width: '55%', backgroundColor: 'var(--gohy-accent)' }}></div>
                    <div className="progress-bar" style={{ width: '45%', backgroundColor: '#20c997' }}></div>
                  </div>
                </div>

                {/* Disclaimer Footnote */}
                <div className="text-center pt-2">
                  <span className="text-secondary font-monospace" style={{ fontSize: '0.68rem' }}>
                    *Illustrative campaign attribution model. Not actual past results.
                  </span>
                </div>
              </div>

              {/* Bottom-Left Floating Pill */}
              <div
                className="position-absolute d-none d-sm-flex align-items-center gap-2 px-3 py-2 rounded-pill shadow-lg border"
                style={{
                  bottom: '-16px',
                  left: '-12px',
                  zIndex: 3,
                  backgroundColor: 'var(--gohy-card)',
                  borderColor: 'var(--gohy-border)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <i className="bi bi-shield-check" style={{ color: 'var(--gohy-accent)', fontSize: '1rem' }}></i>
                <span className="small fw-semibold" style={{ color: 'var(--gohy-text-primary)', fontSize: '0.78rem' }}>
                  Transparent Attribution Setup
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
