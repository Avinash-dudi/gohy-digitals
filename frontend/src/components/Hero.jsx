import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Hero Component — Dark & Light Theme Adaptive
 */
function Hero({ onOpenConsultation }) {
  const handleConsultationClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault();
      onOpenConsultation();
    }
  };

  return (
    <section id="home" className="hero-section position-relative overflow-hidden">
      {/* Dynamic background radial accent glow */}
      <div className="hero-glow"></div>

      <div className="container position-relative">
        <div className="row align-items-center gy-5">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="col-lg-6 text-center text-lg-start">
            {/* Pill Badge */}
            <div className="d-inline-flex align-items-center gap-2 badge-accent mb-3">
              <span className="hero-status-dot"></span>
              <span>Professional Web Services</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-title fw-bold mb-3">
              Complete Web Services &{' '}
              <span className="text-accent-gradient">Digital Solutions</span>
            </h1>

            {/* Professional Agency Description */}
            <p className="hero-subtitle mb-4">
              Comprehensive web development services and end-to-end digital marketing
              solutions. From custom websites to full-scale digital marketing campaigns,
              we help modern businesses thrive online.
            </p>

            {/* Call to Action Buttons */}
            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start mb-4">
              <button
                type="button"
                className="btn btn-accent btn-lg px-4 py-3"
                onClick={handleConsultationClick}
              >
                <i className="bi bi-chat-dots-fill"></i> Free Consultation
              </button>
              <Link to="/portfolio" className="btn btn-outline-accent btn-lg px-4 py-3">
                <i className="bi bi-briefcase me-1"></i> Our Work
              </Link>
            </div>

            {/* Trust Highlights Row */}
            <div className="hero-features d-flex flex-wrap gap-4 justify-content-center justify-content-lg-start pt-3">
              <div className="d-flex align-items-center gap-2 small hero-feature-item">
                <i className="bi bi-speedometer2 text-accent fs-5"></i>
                <span>Fast Performance</span>
              </div>
              <div className="d-flex align-items-center gap-2 small hero-feature-item">
                <i className="bi bi-layers-fill text-accent fs-5"></i>
                <span>Full-Stack Architecture</span>
              </div>
              <div className="d-flex align-items-center gap-2 small hero-feature-item">
                <i className="bi bi-shield-check text-accent fs-5"></i>
                <span>Enterprise Security</span>
              </div>
            </div>
          </div>

          {/* Right Column: Pure CSS-Crafted Web Development Window */}
          <div className="col-lg-6">
            <div className="code-window-wrapper position-relative mx-auto">
              {/* Outer decorative card */}
              <div className="code-window">
                {/* Window Title Bar */}
                <div className="window-header d-flex align-items-center justify-content-between px-3 py-2">
                  <div className="d-flex align-items-center gap-2">
                    <span className="window-dot dot-red"></span>
                    <span className="window-dot dot-yellow"></span>
                    <span className="window-dot dot-green"></span>
                  </div>
                  <div className="window-title small d-flex align-items-center gap-1 font-monospace">
                    <i className="bi bi-filetype-jsx text-accent"></i> WebService.jsx
                  </div>
                  <div className="d-flex align-items-center gap-1 text-accent small font-monospace">
                    <i className="bi bi-circle-fill" style={{ fontSize: '7px' }}></i> Active
                  </div>
                </div>

                {/* Code Body Area */}
                <div className="window-body p-3 p-sm-4 font-monospace">
                  <div className="code-line">
                    <span className="code-keyword">import</span> React{' '}
                    <span className="code-keyword">from</span>{' '}
                    <span className="code-string">'react'</span>;
                  </div>
                  <div className="code-line text-code-comment my-1">
                    {'//'} Custom High-Performance Web Solution
                  </div>
                  <div className="code-line">
                    <span className="code-keyword">const</span>{' '}
                    <span className="code-function">GoHyDigitalAgency</span> = () =&gt; &#123;
                  </div>
                  <div className="code-line ps-3">
                    <span className="code-keyword">return</span> (
                  </div>
                  <div className="code-line ps-4">
                    &lt;<span className="code-component">ResponsiveWebsite</span>
                  </div>
                  <div className="code-line ps-5">
                    <span className="code-prop">design</span>=
                    <span className="code-string">"Modern &amp; Fast"</span>
                  </div>
                  <div className="code-line ps-5">
                    <span className="code-prop">architecture</span>=
                    <span className="code-string">"Full-Stack"</span>
                  </div>
                  <div className="code-line ps-5">
                    <span className="code-prop">seoOptimized</span>=
                    <span className="code-boolean">&#123;true&#125;</span>
                  </div>
                  <div className="code-line ps-4">/&gt;</div>
                  <div className="code-line ps-3">);</div>
                  <div className="code-line">&#125;;</div>
                  <div className="code-line mt-2">
                    <span className="code-keyword">export default</span> GoHyDigitalAgency;
                  </div>

                  {/* Terminal / Status Bar Inside Code Visual */}
                  <div className="terminal-pill mt-4 p-3 rounded-3 d-flex flex-column gap-2">
                    <div className="d-flex align-items-center justify-content-between small">
                      <span className="d-flex align-items-center gap-2 terminal-label">
                        <i className="bi bi-terminal-fill text-accent"></i> Build Status
                      </span>
                      <span className="text-accent fw-semibold d-flex align-items-center gap-1">
                        <i className="bi bi-check-circle-fill"></i> Deployed
                      </span>
                    </div>
                    {/* Responsive stacked status checkmarks */}
                    <div className="d-flex flex-column flex-sm-row justify-content-between gap-1 terminal-subtext extra-small pt-1">
                      <span>✓ 100% Responsive Grid</span>
                      <span>✓ Performance 99/100</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Highlight Badges */}
              <div className="floating-badge badge-top-right">
                <i className="bi bi-lightning-charge-fill text-warning"></i>
                <span>Lightning Fast SEO</span>
              </div>

              <div className="floating-badge badge-bottom-left">
                <i className="bi bi-code-slash text-accent"></i>
                <span>Clean Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
