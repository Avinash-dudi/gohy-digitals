import React, { useState } from 'react';
import Reveal from '../Reveal';
import SectionEyebrow from '../SectionEyebrow';

/**
 * FAQ Section
 * Editorial hairline-divider accordion (un-boxed Jathin Media pattern) with smooth CSS-grid transitions.
 */
export default function HomeFAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'What makes GoHy Digitals different from other digital agencies?',
      a: 'We do not sell vanity metrics like impressions and clicks that do not translate into tangible business revenue. Every campaign is engineered around core commercial outcomes: cost-per-lead, conversion rate, and pipeline velocity. Plus, we integrate web engineering and performance marketing under one roof so your funnels never leak.'
    },
    {
      q: 'How quickly can we expect to see results from campaigns?',
      a: 'For paid ad campaigns (Meta Ads and Google Ads), early data, lead generation, and traffic signals typically begin within the first 7 to 14 days after launch. Organic SEO, content distribution, and search rankings build systematically over a 3 to 6-month horizon as search engines index your authority.'
    },
    {
      q: 'Do you require long-term binding contracts?',
      a: 'No. We believe in earning your business month-over-month. We recommend an initial 90-day engagement window to allow sufficient runway for hypothesis testing, baseline optimization, and audience maturation. After that, partnerships continue on flexible monthly terms.'
    },
    {
      q: 'Who will actually be working on our account?',
      a: 'You collaborate directly with senior performance marketers, creative designers, and web developers — not junior account managers. We maintain transparent communication channels via WhatsApp and regular scheduled strategy reviews.'
    },
    {
      q: 'How do you handle reporting and ad spend transparency?',
      a: 'Complete transparency is non-negotiable. You always retain 100% administrative ownership of your ad accounts and assets. We provide live analytics dashboards and regular video reviews breaking down spend, impressions, CPL, and attribution.'
    },
    {
      q: 'What industries do you specialize in?',
      a: 'We work across real estate, healthcare, B2B services, education, e-commerce, hospitality, automotive, and local retail businesses. Our core framework adapts to any business with a defined offer and target audience.'
    },
    {
      q: 'What is included in the free marketing audit?',
      a: 'We conduct a comprehensive diagnostic of your existing ad campaigns, tracking pixels, conversion funnels, landing page speed, and mobile responsiveness. You receive an actionable roadmap pinpointing budget leaks and immediate optimization opportunities.'
    },
    {
      q: 'How do we get started with GoHy Digitals?',
      a: "Click 'Book a Free Marketing Audit' or contact us directly via WhatsApp or our contact form. We'll schedule a discovery call, review your current channels, and present a custom growth proposal tailored to your goals."
    }
  ];

  const toggleFAQ = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="py-5 py-lg-6 position-relative" style={{ backgroundColor: 'var(--gohy-surface)' }}>
      <div className="container py-4">
        <div className="row g-5 align-items-start">
          {/* Left Sticky Header Column */}
          <div className="col-lg-4">
            <Reveal>
              <SectionEyebrow label="Common Questions" />
              <h2 className="display-6 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                Questions, Answered.
              </h2>
              <p className="text-secondary leading-relaxed mb-0">
                Everything you need to know about partnering with GoHy Digitals for performance marketing and web engineering.
              </p>
            </Reveal>
          </div>

          {/* Right Un-Boxed Editorial Divider Accordion */}
          <div className="col-lg-8">
            <div className="gohy-faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <Reveal key={idx} delay={Math.min(idx * 40, 200)}>
                    <div className={`gohy-faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="w-100 py-4 px-2 px-sm-3 text-start d-flex justify-content-between align-items-center bg-transparent border-0 text-white"
                        onClick={() => toggleFAQ(idx)}
                        style={{ cursor: 'pointer' }}
                        aria-expanded={isOpen}
                      >
                        <span className="fw-bold pe-3" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                          {faq.q}
                        </span>
                        <span className="faq-toggle-badge" aria-hidden="true">
                          <i className="bi bi-plus-lg small"></i>
                        </span>
                      </button>

                      <div className={`gohy-faq-panel ${isOpen ? 'is-open' : ''}`}>
                        <div className="gohy-faq-inner">
                          <div className="px-2 px-sm-3 pb-4 text-secondary leading-relaxed" style={{ fontSize: '0.95rem' }}>
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
