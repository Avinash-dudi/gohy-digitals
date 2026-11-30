import React, { useState } from 'react';

/**
 * FAQ Section — Jathin Media Reference
 * Accordion with 8 core questions addressing objections, deliverables, and timelines.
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
      a: "Click 'Book a Free Audit' or contact us directly via WhatsApp or our contact form. We'll schedule a discovery call, review your current channels, and present a custom growth proposal tailored to your goals."
    }
  ];

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="py-5 position-relative">
      <div className="container py-4">
        {/* Section Header */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '680px' }}>
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3 border"
               style={{ backgroundColor: 'var(--gohy-card)', borderColor: 'var(--gohy-border)' }}>
            <i className="bi bi-question-circle" style={{ color: 'var(--gohy-accent)' }}></i>
            <span className="small fw-semibold text-uppercase" style={{ letterSpacing: '0.06em', fontSize: '0.78rem' }}>
              Common Questions
            </span>
          </div>

          <h2 className="display-5 fw-extrabold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
            Questions, Answered.
          </h2>

          <p className="text-secondary leading-relaxed">
            Everything you need to know about partnering with GoHy Digitals for marketing and web engineering.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mx-auto" style={{ maxWidth: '840px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="mb-3 rounded-3 border overflow-hidden transition-all"
                style={{
                  backgroundColor: 'var(--gohy-card)',
                  borderColor: isOpen ? 'var(--gohy-accent)' : 'var(--gohy-border)'
                }}
              >
                <button
                  type="button"
                  className="w-100 p-4 text-start d-flex justify-content-between align-items-center bg-transparent border-0 text-white"
                  onClick={() => toggleFAQ(idx)}
                  style={{ cursor: 'pointer' }}
                  aria-expanded={isOpen}
                >
                  <span className="fw-bold pe-3" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                    {faq.q}
                  </span>
                  <i
                    className={`bi ${isOpen ? 'bi-dash-circle-fill' : 'bi-plus-circle'} fs-5`}
                    style={{ color: isOpen ? 'var(--gohy-accent)' : 'var(--gohy-text-secondary)', transition: 'transform 0.2s' }}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-secondary leading-relaxed border-top"
                       style={{ borderColor: 'rgba(255, 255, 255, 0.05)', fontSize: '0.95rem' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
