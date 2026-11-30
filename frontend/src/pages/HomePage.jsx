import React from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import Hero from '../components/Hero';
import CapabilitiesTicker from '../components/home/CapabilitiesTicker';
import ProblemsSection from '../components/home/ProblemsSection';
import HomeServicesSection from '../components/home/HomeServicesSection';
import HomeWebServicesSection from '../components/home/HomeWebServicesSection';
import IndustriesSection from '../components/home/IndustriesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import HomeWorkSection from '../components/home/HomeWorkSection';
import WhyPartnerSection from '../components/home/WhyPartnerSection';
import AuditCTASection from '../components/home/AuditCTASection';
import HomeFAQSection from '../components/home/HomeFAQSection';
import ContactCTASection from '../components/home/ContactCTASection';
import LocationSection from '../components/home/LocationSection';

/**
 * HomePage Component (Route: /)
 * Complete 1:1 Reference Architecture aligned with Jathin Media:
 * 1. Hero Section (Approved headline, copy, and live growth preview)
 * 2. Capabilities Ticker (#metrics strip)
 * 3. Marketing Problems & The Fix (#problems 6 cards + solution)
 * 4. 10 Digital Marketing Services (#services grid)
 * 5. 8 Web Services (#web-services grid)
 * 6. 10 Industry Verticals (#industries badges)
 * 7. 4-Step Strategic Growth Framework (#approach)
 * 8. Work & Strategic Outcomes (#work 3 outcome cards)
 * 9. Why Partner With GoHy Digitals (#why 6 principles)
 * 10. Free Marketing Audit CTA (#audit-cta dark container)
 * 11. FAQ Section (#faq 8 accordions)
 * 12. Closing Contact CTA Banner (#contact-cta)
 * 13. Hyderabad Office Location (#location card & map)
 */
export default function HomePage({ onOpenConsultation }) {
  usePageMeta(
    'Performance Marketing & Modern Web Development',
    'GoHy Digitals helps businesses grow through data-driven digital marketing campaigns, high-converting websites, and structured performance funnels in Hyderabad and beyond.'
  );

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <Hero onOpenConsultation={onOpenConsultation} />

      {/* 2. Capabilities & Focus Ticker */}
      <CapabilitiesTicker />

      {/* 3. Problems & The Fix */}
      <ProblemsSection onOpenConsultation={onOpenConsultation} />

      {/* 4. 10 Digital Marketing Services */}
      <HomeServicesSection onOpenConsultation={onOpenConsultation} />

      {/* 5. 8 Web Services */}
      <HomeWebServicesSection onOpenConsultation={onOpenConsultation} />

      {/* 6. 10 Industry Verticals */}
      <IndustriesSection />

      {/* 7. 4-Step Strategic Growth Framework */}
      <WhyChooseUs />

      {/* 8. Strategic Work Outcomes (Illustrative Strategy Showcases) */}
      <HomeWorkSection onOpenConsultation={onOpenConsultation} />

      {/* 9. Why Partner With GoHy Digitals (6 Core Principles) */}
      <WhyPartnerSection />

      {/* 10. Free Marketing Audit CTA Container */}
      <AuditCTASection onOpenConsultation={onOpenConsultation} />

      {/* 11. Frequently Asked Questions (8 Accordion Items) */}
      <HomeFAQSection />

      {/* 12. Closing Contact CTA Banner */}
      <ContactCTASection onOpenConsultation={onOpenConsultation} />

      {/* 13. Hyderabad Office Location & Map */}
      <LocationSection />
    </div>
  );
}
