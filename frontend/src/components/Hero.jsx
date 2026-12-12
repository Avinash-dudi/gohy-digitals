import React, { useEffect, useRef, useState } from 'react';
import SectionEyebrow from './SectionEyebrow';
import { useCountUp } from '../hooks/useCountUp';

/**
 * Modern Agency Hero Component
 * Features a 2-column layout and a coordinated 3-tier Campaign Monitor:
 * - Qualified Leads (+218) & ROAS (3.4x) & Conversions (73%) float gently with staggered delays
 * - Campaign Performance main panel stays firmly anchored (no bounce/float)
 * - Growth Curve draws left-to-right on viewport entry
 * - Numerical metrics (Leads, ROAS, CTR, CPL, Reach, Conversions) count up smoothly
 * - Conversions progress ring sweeps smoothly from 0% to 73%
 * - Active Funnel status indicator pulses softly in emerald
 */
export default function Hero({ onOpenConsultation }) {
  const stageRef = useRef(null);
  const [stageVisible, setStageVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    const node = stageRef.current;
    if (!node || stageVisible) return;

    let observer;
    // Wait one frame so initial 0% / dashoffset:100 paints cleanly before animating
    const rafId = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setStageVisible(true);
              observer.disconnect();
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(node);
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [stageVisible]);

  // Smooth count-up values triggered when Campaign Monitor enters viewport
  const leadsCount = useCountUp(218, stageVisible, 1250, 0);
  const roasCount = useCountUp(3.4, stageVisible, 1250, 1);
  const ctrCount = useCountUp(4.8, stageVisible, 1200, 1);
  const cplCount = useCountUp(34, stageVisible, 1200, 0);
  const reachCount = useCountUp(124.8, stageVisible, 1300, 1);
  const conversionsCount = useCountUp(73, stageVisible, 1350, 0);

  const handleAuditClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="home" className="hero-section position-relative overflow-hidden py-5 py-lg-6 grid-bg">
      {/* Subtle Background Radial Glow */}
      <div className="hero-glow" aria-hidden="true"></div>

      <div className="container position-relative py-1 py-lg-4">
        <div className="row align-items-center gy-5">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="col-lg-6 text-center text-lg-start">
            {/* Minimalist Eyebrow */}
            <div className="mb-3">
              <SectionEyebrow label="Strategy • Growth • Impact" centered />
            </div>

            {/* Main Headline */}
            <h1 className="display-4 fw-extrabold mb-4" style={{ fontFamily: 'var(--font-heading)', lineHeight: '1.14', letterSpacing: '-0.03em' }}>
              Marketing Strategies Built to Drive{' '}
              <span style={{ color: 'var(--gohy-accent)', position: 'relative', display: 'inline-block' }}>
                Better Leads,
              </span>{' '}
              Campaigns, and Business Growth.
            </h1>

            {/* Hero Description */}
            <p className="lead text-secondary mb-4 mb-md-5 mx-auto mx-lg-0" style={{ fontSize: '1.08rem', lineHeight: '1.7', maxWidth: '580px' }}>
              We help businesses grow through performance marketing, creative campaigns, conversion-focused websites, and data-driven digital strategies focused on measurable growth.
            </p>

            {/* Call to Action Buttons */}
            <div className="d-flex flex-column flex-sm-row flex-wrap gap-3 justify-content-center justify-content-lg-start mb-4">
              <button
                type="button"
                className="btn btn-gohy-primary btn-lg px-4 py-3 rounded-pill fw-bold d-inline-flex align-items-center justify-content-center gap-2 shadow hero-cta-btn"
                onClick={handleAuditClick}
              >
                <span>Book a Free Marketing Audit</span>
                <i className="bi bi-arrow-right-short fs-4 card-arrow"></i>
              </button>
              <a
                href="#services"
                className="btn btn-gohy-outline btn-lg px-4 py-3 rounded-pill fw-semibold d-inline-flex align-items-center justify-content-center gap-2 hero-cta-btn"
              >
                <span>Explore Our Services</span>
                <i className="bi bi-chevron-down small"></i>
              </a>
            </div>

            {/* Compact Capabilities / Trust Row */}
            <div className="d-flex flex-wrap gap-3 gap-md-4 justify-content-center justify-content-lg-start pt-4 border-top" style={{ borderColor: 'var(--gohy-border)' }}>
              {['Meta Ads', 'Google Ads', 'Creative Strategy', 'Growth Audits'].map((item) => (
                <div key={item} className="d-flex align-items-center gap-2 small text-secondary">
                  <i className="bi bi-check2-circle fs-5" style={{ color: 'var(--gohy-accent)' }}></i>
                  <span className="fw-semibold" style={{ color: 'var(--gohy-text-primary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Layered Floating Campaign Performance Panel */}
          <div className="col-lg-6">
            <div
              ref={stageRef}
              className={`campaign-monitor-stage ${stageVisible ? 'is-visible' : ''}`}
              aria-hidden="true"
            >
              {/* Ambient Emerald Depth Orbs */}
              <div className="campaign-orb-left"></div>
              <div className="campaign-orb-right"></div>

              {/* Tier 1: Top Floating Stat Chips (Staggered Delays) */}
              <div className="d-flex align-items-start justify-content-between gap-3 px-sm-2">
                <div className="campaign-float-chip px-3 py-2 d-inline-flex align-items-center gap-3">
                  <div>
                    <div className="text-uppercase text-secondary fw-semibold" style={{ fontSize: '0.65rem', letterSpacing: '0.1em' }}>
                      Qualified Leads
                    </div>
                    <div className="fw-extrabold font-monospace d-flex align-items-center gap-1" style={{ fontSize: '1.15rem', color: '#FFFFFF' }}>
                      <span>+{Math.round(leadsCount)}</span>
                      <i className="bi bi-arrow-up-short fs-5" style={{ color: 'var(--gohy-accent)' }}></i>
                    </div>
                  </div>
                </div>

                <div className="campaign-float-pill px-3 py-2 d-inline-flex align-items-center gap-2">
                  <span className="text-uppercase fw-semibold" style={{ fontSize: '0.68rem', letterSpacing: '0.08em', opacity: 0.9 }}>
                    ROAS
                  </span>
                  <span className="fw-extrabold font-monospace" style={{ fontSize: '1.05rem' }}>
                    {roasCount.toFixed(1)}x
                  </span>
                </div>
              </div>

              {/* Tier 2: Central Anchored Campaign Performance Panel */}
              <div className="campaign-main-panel">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <div className="fw-bold" style={{ color: '#FFFFFF', fontSize: '1.02rem', fontFamily: 'var(--font-heading)' }}>
                      Campaign Performance
                    </div>
                    <div className="text-secondary" style={{ fontSize: '0.75rem' }}>
                      Illustrative 30-day funnel model
                    </div>
                  </div>
                  <span
                    className="badge rounded-pill px-3 py-1 fw-semibold d-inline-flex align-items-center gap-2"
                    style={{ backgroundColor: 'rgba(14, 173, 105, 0.12)', color: 'var(--gohy-accent)', fontSize: '0.72rem' }}
                  >
                    <span className="badge-pulse active-funnel-dot"></span>
                    <span>Active Funnel</span>
                  </span>
                </div>

                {/* Prominent Borderless SVG Growth Curve (Draws Left-to-Right on Viewport Entry) */}
                <div className="my-3">
                  <svg viewBox="0 0 360 130" className="w-100" style={{ height: '132px', display: 'block', overflow: 'visible' }} preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gohyCurveFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0EAD69" stopOpacity="0.34" />
                        <stop offset="75%" stopColor="#0EAD69" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#0EAD69" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    <path
                      className="campaign-curve-area"
                      d="M 4 114 C 55 108, 95 96, 145 78 C 195 60, 235 52, 285 30 C 315 18, 338 14, 354 10 L 354 128 L 4 128 Z"
                      fill="url(#gohyCurveFill)"
                    />
                    <path
                      className="campaign-curve-line"
                      pathLength="100"
                      d="M 4 114 C 55 108, 95 96, 145 78 C 195 60, 235 52, 285 30 C 315 18, 338 14, 354 10"
                      fill="none"
                      stroke="#0EAD69"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle className="campaign-curve-dot-ring" cx="354" cy="10" r="8" fill="rgba(14, 173, 105, 0.25)" />
                    <circle className="campaign-curve-dot" cx="354" cy="10" r="5" fill="#0EAD69" stroke="#131920" strokeWidth="2.5" />
                  </svg>
                </div>

                {/* Hairline-Separated Borderless Metrics (Count Up on Viewport Entry) */}
                <div className="row g-3 pt-3 mt-2 border-top text-start" style={{ borderColor: 'var(--gohy-border)' }}>
                  <div className="col-4">
                    <div className="text-secondary text-uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.06em' }}>
                      CTR
                    </div>
                    <div className="fw-bold font-monospace mt-1" style={{ color: '#FFFFFF', fontSize: '1.05rem' }}>
                      {ctrCount.toFixed(1)}%
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-secondary text-uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.06em' }}>
                      CPL
                    </div>
                    <div className="fw-bold font-monospace mt-1" style={{ color: 'var(--gohy-accent)', fontSize: '1.05rem' }}>
                      &darr; {Math.round(cplCount)}%
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="text-secondary text-uppercase" style={{ fontSize: '0.68rem', letterSpacing: '0.06em' }}>
                      Reach
                    </div>
                    <div className="fw-bold font-monospace mt-1" style={{ color: '#FFFFFF', fontSize: '1.05rem' }}>
                      {reachCount.toFixed(1)}K
                    </div>
                  </div>
                </div>
              </div>

              {/* Tier 3: Bottom-Right Floating Conversions Ring (Floats + Progress Ring Sweeps 0% -> 73%) */}
              <div className="campaign-float-conversions px-3 py-2 me-sm-2 d-inline-flex align-items-center gap-3">
                <svg width="42" height="42" viewBox="0 0 42 42">
                  <circle cx="21" cy="21" r="17" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
                  <circle
                    className="conversions-progress-ring"
                    cx="21"
                    cy="21"
                    r="17"
                    fill="none"
                    stroke="#0EAD69"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="100"
                    transform="rotate(-90 21 21)"
                  />
                  <text
                    x="21"
                    y="24.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {Math.round(conversionsCount)}%
                  </text>
                </svg>
                <div>
                  <div className="text-uppercase text-secondary fw-semibold" style={{ fontSize: '0.64rem', letterSpacing: '0.09em' }}>
                    Conversions
                  </div>
                  <div className="fw-bold small" style={{ color: '#FFFFFF' }}>
                    On track
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
